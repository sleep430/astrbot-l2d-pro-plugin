import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import assert from 'node:assert/strict'

// Follow the current entry points. Old hashed files on a developer machine must not count.
function graph(entries) {
  const visited = new Map()
  function walk(file) {
    if (visited.has(file)) return
    const source = readFileSync(file, 'utf8')
    visited.set(file, source)
    for (const [, relative] of source.matchAll(
      /(?:from\s*|import\s*\(?\s*|src=)["'](\.\.?\/[^"']+\.js)["']/g
    )) {
      walk(join(file, '..', relative))
    }
  }
  entries.forEach(walk)
  return [...visited.values()].join('\n')
}
const settings = graph(['dist/settings.html'])
const main = graph(['dist/main.html'])
const desktop = graph(['dist-electron/main.js', 'dist-electron/preload.js'])
assert(
  settings.includes('model/pipeline') && settings.includes('expressionReturnExpression'),
  'Missing click configuration or test page'
)
assert(
  main.includes('expressionReturnExpression') && main.includes('hitAreas'),
  'Missing desktop click handler'
)
assert(
  desktop.includes('model:pipelineResult') && desktop.includes('model:pipeline'),
  'Missing model test IPC'
)
assert(readdirSync('dist').includes('welcome.html'))
console.log('Verified model interaction bundles and desktop IPC')
