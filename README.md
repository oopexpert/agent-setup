# agent-setup

Eine neutrale Ablage für die Bausteine eines KI-Agenten-Setups: **Skills**, **Agentenrollen** und **Prompts**.

Das Repository enthält Inhalt und Struktur, sonst nichts. Es erzeugt, installiert oder konfiguriert nichts und hat keinen Bezug zu einem bestimmten Werkzeug. Einzige Ausnahme: Skills dürfen unter `references/` Beispielskripte als Vorlage mitbringen. Sie werden vom Setup nie ausgeführt, sind in sich geschlossen und müssen vor Gebrauch an das Projekt angepasst werden. Wie ein Werkzeug diese Dateien findet oder liest, ist Sache des Werkzeugs und seiner eigenen Dokumentation.

## Verzeichnisstruktur

| Pfad | Inhalt | Zweck |
|---|---|---|
| `skills/<name>/SKILL.md` | Skill | Wiederverwendbares Fachwissen für eine Aufgabenart. Wird geladen, wenn die Beschreibung zur Aufgabe passt. |
| `agents/<name>.md` | Agentenrolle | Eine Rolle mit eigenem Auftrag, Grenzen und Arbeitsweise. Ihr Text ist die Rollenanweisung. |
| `prompts/<name>.md` | Prompt | Ein wiederverwendbarer Arbeitsauftrag mit Platzhalter für die konkrete Aufgabe. |
| `LICENSE` | Lizenz | MIT-Lizenz. |

Weitere Dateien eines Skills (zum Beispiel `references/` oder `assets/`) liegen im Verzeichnis des Skills. Ein Skill ist in sich geschlossen.

## Formate

Jede Datei beginnt mit einem Frontmatter zwischen zwei `---`-Zeilen. Danach folgt der Inhalt als Markdown. Dateien sind UTF-8 mit LF-Zeilenenden, ohne BOM.

### Skill

| Feld | Pflicht | Bedeutung |
|---|---|---|
| `name` | ja | Kleinbuchstaben, Ziffern und Bindestriche. Gleich dem Verzeichnisnamen. |
| `description` | ja | Was der Skill leistet und wann er gilt. Höchstens 1024 Zeichen. |

Der Inhalt enthält die Regeln und Prüfungen des Skills. Skills sind auf Englisch geschrieben.

### Agentenrolle

| Feld | Pflicht | Werte | Bedeutung |
|---|---|---|---|
| `name` | ja | wie Dateiname ohne `.md` | Eindeutiger Rollenname. |
| `description` | ja | Text | Wofür die Rolle zuständig ist und wann sie beauftragt wird. |
| `role` | ja | `coordinator`, `specialist` | `coordinator` steuert den Ablauf und delegiert. `specialist` erledigt einen begrenzten Auftrag. |
| `creativity` | nein | Zahl von 0 bis 1 | Gewünschte Streuung der Antworten. Niedrig für prüfende, höher für entwerfende Rollen. |
| `access` | nein | siehe unten | Was die Rolle tun darf. |

`access` kennt drei Schlüssel mit den Werten `allow` oder `deny`:

| Schlüssel | Bedeutung |
|---|---|
| `edit` | Dateien ändern |
| `execute` | Befehle ausführen |
| `delegate` | Aufträge an andere Rollen vergeben |

Ein fehlender Schlüssel bedeutet: keine Aussage der Rolle, die Voreinstellung entscheidet der Nutzer des Setups. Agentenrollen sind auf Deutsch geschrieben.

### Prompt

| Feld | Pflicht | Bedeutung |
|---|---|---|
| `name` | ja | Eindeutiger Name, gleich dem Dateinamen ohne `.md`. |
| `description` | ja | Wofür der Prompt gedacht ist. |
| `coordinator` | nein | Name der Rolle aus `agents/`, die den Auftrag steuert. |

Der Platzhalter `{{arguments}}` im Text steht für die konkrete Aufgabe, die beim Verwenden eingesetzt wird.

## Schreibweisen im Text

| Schreibweise | Bedeutung |
|---|---|
| `@rolle` | Verweis auf die Rolle `agents/rolle.md`, zum Beispiel `@product-owner`. |
| `` `skill-name` `` | Verweis auf den Skill `skills/skill-name/`. |
| `{{arguments}}` | Platzhalter für die konkrete Aufgabe in einem Prompt. |
| `AGENTS.md` | Projektregeldatei des Projekts, in dem das Setup verwendet wird. Ihre Regeln gehen den allgemeinen Vorgaben dieser Bausteine vor. |
| `orchestration-summary.md` | Statusdatei eines mehrphasigen Vorhabens, siehe Skill `agent-workflow-orchestration`. |

## Katalog

### Skills

| Skill | Zweck |
|---|---|
| `agent-workflow-orchestration` | Mehrphasige Agentenarbeit steuern: Ablauf wählen, Artefakte führen, Phasengates, Übergaben, Gesamtprüfung. |
| `browser-smoke-testing` | Rauchtest einer Web-Oberfläche in einem echten Browser: echte Zeigerereignisse, frischer Zustand, wiederholbares Skript, Gegenprobe, Grenzen der Automatisierung. |
| `clean-code-architectural-refactoring` | Code mit klarer Verantwortung, klarem Kontrollfluss und passenden Tests schreiben oder verhaltenserhaltend umbauen. |
| `counter-test-discipline` | Gegenprobe: Ein Test oder Schutz gilt erst, wenn er mit absichtlichem Fehler an der erwarteten Stelle rot wurde; Wiederherstellung belegen. |
| `db-snapshot-test-data` | Testdaten einmal deterministisch über die Schnittstelle erzeugen, als Datenbankabzug mit Metadaten sichern, in Sekunden einspielen und nur die letzte Meile testen. Beispielskript unter `references/`. |
| `dev-without-docker` | Entwicklungsschleife ohne Container für Anwendungsteile: nur die Datenbank im Container, Anwendung lokal, abgekoppelter Start, Volllauf mit Containern einmal je Welle. Beispielskript unter `references/`. |
| `domain-feature-strategy` | Strategie eines Features festlegen: Domänengrenzen, Nutzen, Scope, Risiken, nichtfunktionale Ziele. |
| `evidence-based-reporting` | Berichte über Läufe nur mit Ausgabedatei und exakter Ergebniszeile akzeptieren; Berichte gegen Belege prüfen. Beispielskript unter `references/`. |
| `orchestrator-guardrails` | Regeln für Koordinierende: Zeit messen, Abbruchregel, Diagnose vor Fix, Volllauf je Welle, Aufgabenzuschnitt, verhältnismäßige Gates. |
| `process-retrospective` | Den Prozess einer abgeschlossenen Etappe auswerten: Befund mit Zahlen, Ergebnisse getrennt nach projektspezifisch und projektübergreifend, Abnahme und Wirkungsmessung. |
| `session-reflection-agents-md` | Eine abgeschlossene Sitzung auswerten und belegte, wiederverwendbare Erkenntnisse in `AGENTS.md` überführen. |
| `smoke-script-engineering` | Handwerk für große oder instabile Rauchtest-Skripte: auf konkrete Elemente warten, Abschnitte mit eigenen Daten, flüchtige Zustände erzwingen, Volllauf nach Ablaufänderung, verhaltensgleiche Zerlegung. |
| `story-breakdown-acceptance-criteria` | Anforderungen in kleine User Stories mit prüfbaren Given/When/Then-Kriterien zerlegen; Standardkriterien-Katalog und schlanke Story-Vorlage. |
| `test-level-by-integration-risk` | Tests nach Integrationsrisiko auf die günstigste Ebene legen (Unit, Slice mit Fakes, echte Infrastruktur, Browser). |
| `ui-ux-interaction-standards` | Verbindliche Standards für Oberflächen, Formulare, Navigation, Barrierefreiheit und deren Prüfung; einschließlich Fokusverhalten im echten Browser, Speicherstatus, veraltetem Zustand, Anmeldung und Sitzung. |

### Agentenrollen

| Rolle | Art | Zugriff | Zweck | Nutzt Skills |
|---|---|---|---|---|
| `agile-manager` | `coordinator` | ändern, ausführen, delegieren | Steuert einen Auftrag von der Strategie bis zur Prüfung und hält den Status fest. Implementiert nicht selbst. | `agent-workflow-orchestration`, `orchestrator-guardrails`, `evidence-based-reporting`, `process-retrospective`, `session-reflection-agents-md` |
| `strategist` | `specialist` | ändern, ausführen | Legt Richtung, Nutzen, Scope und Leitplanken fest. Keine Stories, keine Technik. | `domain-feature-strategy` |
| `product-owner` | `specialist` | ändern, ausführen | Zerlegt Anforderungen in Stories mit prüfbaren Kriterien. | `story-breakdown-acceptance-criteria`, `ui-ux-interaction-standards` |
| `architect` | `specialist` | ändern, ausführen | Übersetzt Stories in technische Grenzen, Schnittstellen, Risiken und Arbeitspakete. | |
| `ui-ux-designer` | `specialist` | ändern, ausführen | Entwirft Nutzungsfluss, Informationsstruktur und Barrierefreiheit. | `ui-ux-interaction-standards` |
| `backend-developer` | `specialist` | ändern, ausführen | Setzt Backend-Pakete samt Tests um. | `clean-code-architectural-refactoring`, `test-level-by-integration-risk`, `counter-test-discipline`, `dev-without-docker`, `db-snapshot-test-data` |
| `frontend-developer` | `specialist` | ändern, ausführen | Setzt Oberflächen und deren Tests um. | `clean-code-architectural-refactoring`, `ui-ux-interaction-standards`, `browser-smoke-testing`, `smoke-script-engineering`, `dev-without-docker`, `db-snapshot-test-data` |
| `clean-code-guardian` | `specialist` | ausführen, **nicht ändern** | Prüft Änderungen als unabhängiger Reviewer und liefert Befunde. | `clean-code-architectural-refactoring` |
| `e2e-tester` | `specialist` | ändern, ausführen | Leitet Ende-zu-Ende-Prüfungen aus den Kriterien ab und führt sie aus. | `browser-smoke-testing`, `smoke-script-engineering`, `counter-test-discipline`, `db-snapshot-test-data` |
| `cicd-specialist` | `specialist` | ändern, ausführen | Analysiert und ändert Build-, CI/CD- und Automatisierungsinfrastruktur. | |

### Prompts

| Prompt | Steuernde Rolle | Zweck |
|---|---|---|
| `orchestrate` | `agile-manager` | Koordiniert einen mehrphasigen Auftrag durch passende Spezialisten mit festgehaltenen Artefakten und Abschlussprüfung. |

## Zusammenspiel

Ein größeres Vorhaben läuft in dieser Reihenfolge. Kleine Änderungen nehmen die kürzeste passende Abkürzung.

1. `@agile-manager` wählt den Ablauf und führt die Statusdatei.
2. `@strategist` klärt Richtung und Scope, bei reinen Fehlerbehebungen entfällt der Schritt.
3. `@product-owner` formuliert Stories mit Kriterien.
4. `@architect` schneidet die technischen Arbeitspakete, `@ui-ux-designer` entwirft bei Oberflächen die Struktur.
5. `@backend-developer` und `@frontend-developer` setzen Paket für Paket um.
6. `@clean-code-guardian`, `@e2e-tester` und `@cicd-specialist` kommen bei Bedarf hinzu.
7. `@agile-manager` prüft das Ergebnis und berichtet nur Tatsächliches.

Die Rollen verweisen aufeinander mit `@rolle`.

## Pflegeregeln

- Name im Frontmatter und Datei- beziehungsweise Verzeichnisname sind gleich.
- Ein neuer Baustein kommt in das Verzeichnis seiner Art und erhält einen Eintrag im Katalog dieser README.
- Verweise `@rolle` und `` `skill-name` `` müssen auf vorhandene Dateien zeigen.
- Keine Bezüge auf ein bestimmtes Werkzeug, keine Pfade, Projekt-, Bibliotheks- oder Fehlercodenamen eines Projekts und keine Zugangsdaten in den Bausteinen. Aus einem Projekt wandert nur ins Setup, was ohne Projektwissen verständlich und anwendbar ist und dort erprobt wurde (siehe `process-retrospective`).
- Ein Skill steht für genau eine Aufgabenart. Längere Referenzen und Beispielskripte gehören in dessen Unterverzeichnis `references/`; Beispielskripte sind neutral, ohne Zugangsdaten und als Vorlage gekennzeichnet.

## Lizenz

[MIT](LICENSE)
