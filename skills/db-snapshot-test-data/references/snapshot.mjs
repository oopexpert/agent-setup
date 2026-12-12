#!/usr/bin/env node
// Example: database snapshot with metadata, validity check and restore. PostgreSQL in a container.
// No dependencies (Node >= 18). Adapt names, paths and VERSION_QUERY to your project; this is a starting point.
//
// node snapshot.mjs create   --name base --container db --dir snapshots --dataset-dir seed --migrations-dir db/migration --version-query "<SQL returning the current schema version>"
// node snapshot.mjs validate --name base --dir snapshots --dataset-dir seed --migrations-dir db/migration
// node snapshot.mjs restore  --name base --container db --dir snapshots --dataset-dir seed --migrations-dir db/migration
//
// Assumptions: the container has POSTGRES_USER / POSTGRES_DB in its environment, and migration files are
// named V<number>__<text>.sql (change MIGRATION_PATTERN for other conventions).
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { join, resolve, relative } from 'node:path'

const MIGRATION_PATTERN = /^V(\d+)__.+\.sql$/

const [command, ...rest] = process.argv.slice(2)
const opt = (key, fallback) => {
  const i = rest.indexOf(`--${key}`)
  return i >= 0 ? rest[i + 1] : fallback
}
const name = opt('name', 'base')
const dir = resolve(opt('dir', 'snapshots'))
const datasetDir = resolve(opt('dataset-dir', 'seed'))
const migrationsDir = resolve(opt('migrations-dir', 'db/migration'))
const container = opt('container', 'db')
const versionQuery = opt('version-query', '')

const run = (cmd, args) => execFileSync(cmd, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 180000 })
const docker = (...args) => run('docker', args)
const shInContainer = (script) => docker('exec', container, 'sh', '-c', script)

function filesRecursive(root) {
  return readdirSync(root, { withFileTypes: true })
    .flatMap((entry) => (entry.isDirectory() ? filesRecursive(join(root, entry.name)) : [join(root, entry.name)]))
    .sort()
}

// Hash over path and content of EVERY dataset file (including module directories); leaving a directory out
// would accept an outdated dump as valid.
function datasetHash() {
  const hash = createHash('sha256')
  for (const file of filesRecursive(datasetDir)) {
    hash.update(relative(datasetDir, file).replaceAll('\\', '/'))
    hash.update('\0')
    hash.update(readFileSync(file))
    hash.update('\0')
  }
  return hash.digest('hex')
}

function codeMigrationVersion() {
  const versions = readdirSync(migrationsDir)
    .map((file) => MIGRATION_PATTERN.exec(file)?.[1])
    .filter(Boolean)
    .map(Number)
  if (!versions.length) throw new Error(`No migrations found in ${migrationsDir}`)
  return Math.max(...versions)
}

function validate() {
  const metaPath = join(dir, `${name}.json`)
  const dumpPath = join(dir, `${name}.dump`)
  if (!existsSync(metaPath) || !existsSync(dumpPath) || statSync(dumpPath).size === 0) {
    return { valid: false, reason: 'dump or metadata missing' }
  }
  let meta
  try { meta = JSON.parse(readFileSync(metaPath, 'utf8')) } catch { return { valid: false, reason: 'metadata unreadable' } }
  if (meta.datasetHash !== datasetHash()) return { valid: false, reason: 'dataset hash differs (dataset changed since the dump)' }
  const snapshotVersion = Number(meta.schemaVersion)
  const codeVersion = codeMigrationVersion()
  if (!Number.isInteger(snapshotVersion) || snapshotVersion < 1 || snapshotVersion > codeVersion) {
    return { valid: false, reason: `schema version ${meta.schemaVersion} invalid (code is at ${codeVersion})` }
  }
  // An older snapshot is valid: the application migrates forward when it starts.
  return { valid: true, reason: `hash equal, schema ${snapshotVersion} <= code ${codeVersion}`, meta }
}

function create() {
  if (!versionQuery) throw new Error('--version-query is required (SQL that returns the current schema version)')
  mkdirSync(dir, { recursive: true })
  const remote = `/tmp/${name}.dump`
  shInContainer(`pg_dump -Fc -U "$POSTGRES_USER" -d "$POSTGRES_DB" -f ${remote}`)
  docker('cp', `${container}:${remote}`, join(dir, `${name}.dump`)) // copy the file; a pipe would corrupt binary data in some shells
  docker('exec', container, 'rm', '-f', remote)
  const schemaVersion = shInContainer(`psql -U "$POSTGRES_USER" -d "$POSTGRES_DB" -Atc "${versionQuery}"`).trim()
  let commit = 'unknown'
  let uncommittedChanges = null
  try {
    commit = run('git', ['rev-parse', '--short', 'HEAD']).trim()
    uncommittedChanges = run('git', ['status', '--porcelain']).trim().length > 0
  } catch { /* no working copy: no commit information */ }
  writeFileSync(join(dir, `${name}.json`), JSON.stringify({
    name, createdAt: new Date().toISOString(), commit, uncommittedChanges, schemaVersion, datasetHash: datasetHash(),
    // add: account names, named demo objects, description of the state. Never passwords.
  }, null, 2) + '\n', 'utf8')
  console.log(`${name}.dump created, schema ${schemaVersion}, commit ${commit}`)
}

function restore() {
  const check = validate()
  if (!check.valid) { console.error(`Snapshot invalid: ${check.reason}`); process.exit(1) }
  // Stop the application first (it holds connections). A failing restore must abort loudly: no silent fallback.
  docker('cp', join(dir, `${name}.dump`), `${container}:/tmp/restore.dump`)
  try {
    shInContainer([
      'dropdb -U "$POSTGRES_USER" --if-exists --force "$POSTGRES_DB"',
      'createdb -U "$POSTGRES_USER" "$POSTGRES_DB"',
      'pg_restore -U "$POSTGRES_USER" -d "$POSTGRES_DB" --no-owner --exit-on-error /tmp/restore.dump',
    ].join(' && '))
  } catch (error) {
    console.error(`Restore failed (defective dump?): ${String(error.stderr ?? error.message).split('\n').slice(0, 5).join('\n')}`)
    process.exit(1)
  } finally {
    try { docker('exec', container, 'rm', '-f', '/tmp/restore.dump') } catch { /* best effort */ }
  }
  console.log(`Restored ${name}: ${check.reason}. Start the application and poll its health endpoint.`)
}

try {
  if (command === 'create') create()
  else if (command === 'validate') { const result = validate(); console.log(result.valid ? `valid: ${result.reason}` : `invalid: ${result.reason}`); process.exit(result.valid ? 0 : 1) }
  else if (command === 'restore') restore()
  else { console.error('usage: snapshot.mjs create|validate|restore [options]'); process.exit(2) }
} catch (error) {
  console.error(String(error.stderr ?? error.message))
  process.exit(1)
}
