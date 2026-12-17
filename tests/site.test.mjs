import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
const read = file => readFileSync(file, 'utf8')

test('Pages paths work under the repository prefix and every local anchor resolves', () => {
  const page = read('docs/index.html')
  for (const [,url] of page.matchAll(/(?:src|href|data-image)="([^"]+)"/g)) {
    if (url.startsWith('https://')) continue
    if (url.startsWith('#')) assert.ok(page.includes('id="' + url.slice(1) + '"'), url)
    else {
      assert.ok(!url.startsWith('/'), url)
      assert.ok(statSync('docs/' + url).size > 0, url)
    }
  }
  for (const [,url] of read('docs/site.css').matchAll(/url\(["']?([^"')]+)["']?\)/g))
    assert.ok(statSync('docs/' + url).size > 0, url)
})

test('the skill download matches the installable source', () => {
  for (const file of ['SKILL.md', 'agents/openai.yaml']) {
    const path = 'dems-plugin/' + file
    const packaged = execFileSync('unzip', ['-p', 'docs/dems-plugin.zip', path], {encoding:'utf8'})
    assert.equal(packaged, read('skills/' + path))
  }
})
