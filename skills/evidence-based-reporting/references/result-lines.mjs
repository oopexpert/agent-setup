#!/usr/bin/env node
// Example: print only the decisive result lines of test/build/smoke output files, plus the file's modification time.
// Usage: node result-lines.mjs <file> [<file> ...]
// Adapt PATTERN to the tools in use. Exit code 1 if any file is missing or has no result line.
import { existsSync, readFileSync, statSync } from 'node:fs'

const PATTERN = /Tests run:.*Skipped: \d+$|BUILD (SUCCESS|FAILURE)|^Result:|Test Files|^\s+Tests\s|FAIL |<<< (FAILURE|ERROR)/

const files = process.argv.slice(2)
if (!files.length) { console.error('usage: result-lines.mjs <file> [<file> ...]'); process.exit(2) }

let problem = false
for (const file of files) {
  console.log(`== ${file}`)
  if (!existsSync(file)) { console.log('   (file missing)'); problem = true; continue }
  console.log(`   modified: ${statSync(file).mtime.toISOString()}`)
  // Output redirected with ">" in Windows PowerShell 5.1 is UTF-16; decode accordingly.
  const buffer = readFileSync(file)
  const text = buffer[0] === 0xff && buffer[1] === 0xfe ? buffer.toString('utf16le') : buffer.toString('utf8')
  const hits = text.split(/\r?\n/).filter((line) => PATTERN.test(line)).slice(-6)
  if (!hits.length) { console.log('   (no result line found: run incomplete?)'); problem = true }
  for (const hit of hits) console.log(`   ${hit.trim().slice(0, 220)}`)
}
process.exit(problem ? 1 : 0)
