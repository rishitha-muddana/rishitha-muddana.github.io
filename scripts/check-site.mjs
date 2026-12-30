import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

// Check the same paths in the working tree and the final Pages artifact.
const output = process.argv[2]
const root = output || 'public'
const site = 'https://rishitha-muddana.github.io/'
const html = readFileSync(join(output || '.', 'index.html'), 'utf8')
const read = file => readFileSync(join(root, file), 'utf8')
const page = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])

assert.equal(page['@type'], 'ProfilePage')
assert.equal(page.mainEntity['@type'], 'Person')
assert.equal(page.url, site)
assert.equal(page.mainEntity.url, site)
assert.ok(html.includes(`<link rel="canonical" href="${site}"`))
assert.ok(html.includes(`property="og:url" content="${site}"`))
assert.ok(html.includes(`property="og:image" content="${page.mainEntity.image}"`))
assert.ok(html.includes(`<title>${page.name}</title>`))
assert.doesNotMatch(html, /<meta[^>]*noindex/i)
assert.ok(read('robots.txt').includes(`Sitemap: ${site}sitemap.xml`))
assert.ok(read('sitemap.xml').includes(`<loc>${site}</loc>`))
assert.equal(html.match(/<h1\b/g)?.length, 1)
for (const profile of page.mainEntity.sameAs) {
  assert.ok(html.includes(`href="${profile}"`), `Missing profile link: ${profile}`)
}

const ids = new Set(Array.from(html.matchAll(/\bid="([^"]+)"/g), match => match[1]))
for (const [, id] of html.matchAll(/<a\b[^>]*\bhref="#([^"]+)"/g)) {
  assert.ok(ids.has(id), `Missing section: #${id}`)
}

// The grid and the guide both look up project details by article ID.
const projects = html.match(/<section id="projects"[^>]*>([\s\S]*?)<\/section>/)[1]
const cards = [...projects.matchAll(/<article id="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)]
assert.ok(cards.length > 0)
for (const [, id, card] of cards) {
  const panel = card.match(/aria-controls="([^"]+)"/)?.[1]
  const summary = card.match(/aria-describedby="([^"]+)"/)?.[1]
  assert.ok(ids.has(panel) && ids.has(summary), 'Missing project panel or summary for ' + id)
  const details = html.split('<template id="read-' + id + '">')[1]?.split('</template>')[0]
  assert.ok(details?.includes('data-hint='), 'Missing project description for ' + id)
  assert.doesNotMatch(card + details, /<(?:b|strong|mark)\b/i)
  const repo = details.match(/href="https:\/\/github\.com\/rishitha-muddana\/([^"/]+)"/)?.[1]
  assert.ok(repo && details.includes('href="' + site + repo + '/"'), 'Missing source or demo for ' + id)
}

const paths = new Set([new URL(page.mainEntity.image).pathname])
for (const [, path] of html.matchAll(/(?:src|href)="(\/[^"]+)"/g)) paths.add(path)
for (const [, path] of read('portfolio/styles.css').matchAll(/url\(["']?(\/[^"')]+)["']?\)/g)) {
  paths.add(path)
}
for (const path of paths) {
  const file = statSync(join(root, path))
  assert.ok(file.isFile() && file.size > 0, `Missing file: ${path}`)
}
console.log(`Checked search metadata, page links, ${cards.length} projects and ${paths.size} local assets.`)
