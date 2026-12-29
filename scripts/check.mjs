import { readFile, readdir, stat } from 'node:fs/promises'
import { resolve, join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import assert from 'node:assert/strict'
import { site } from '../src/config.mjs'
import { posts } from '../src/content.mjs'

const dist = resolve(fileURLToPath(new URL('../dist/', import.meta.url)))
async function files(dir) {
  const out = []
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) out.push(...(await files(path)))
    else if (entry.name.endsWith('.html')) out.push(path)
  }
  return out
}

const pages = await files(dist)
assert.equal(pages.length, 11, '10 páginas + 404')
const htmls = new Map(
  await Promise.all(
    pages.map(async (file) => [file, await readFile(file, 'utf8')]),
  ),
)
const home = htmls.get(join(dist, 'index.html'))
const isIndexable = home.includes('name="robots" content="index,follow"')
for (const [file, html] of htmls) {
  const route =
    '/' +
    relative(dist, file)
      .split(sep)
      .join('/')
      .replace(/index\.html$/, '')
  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, 'Um H1: ' + route)
  assert.match(html, /lang="pt-BR"/)
  assert.match(html, /name="viewport"/)
  assert.match(html, /name="description"/)
  assert.ok(
    html.includes('data-ssr data-path="' + route + '"'),
    'HTML não pré-renderizado: ' + route,
  )
  assert.match(html, /<script type="module"[^>]+src="\/assets\//)
  assert.doesNotMatch(html, /PAGE_META_START|\/src\/main\.js/)
  assert.ok(
    html.includes(
      'name="robots" content="' +
        (isIndexable && route !== '/404.html'
          ? 'index,follow'
          : 'noindex,nofollow') +
        '"',
    ),
  )
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(([, id]) => id)
  assert.equal(ids.length, new Set(ids).size, 'ID duplicado: ' + route)
  for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"]*|#[^"]+)"/g)) {
    if (url.startsWith('//')) continue
    const resolved = new URL(url, 'https://site.invalid' + route)
    let target = join(
      dist,
      decodeURIComponent(resolved.pathname).replace(/^\//, ''),
    )
    const info = await stat(target).catch(() => null)
    assert.ok(info, 'Recurso interno ausente: ' + url + ' em ' + route)
    if (info.isDirectory()) target = join(target, 'index.html')
    await stat(target)
    if (resolved.hash && htmls.has(target)) {
      assert.ok(
        htmls
          .get(target)
          .includes('id="' + decodeURIComponent(resolved.hash.slice(1)) + '"'),
        'Âncora ausente: ' + url + ' em ' + route,
      )
    }
  }
}
assert.match(home, /Médico generalista/)
assert.match(home, /adultos e idosos/)
assert.ok(home.includes('wa.me/' + site.phone), 'WhatsApp configurado')
assert.match(home, /192 \(SAMU\)/)
const bio = htmls.get(join(dist, 'bio', 'index.html'))
assert.match(bio, /Consultar valor e horários/)
assert.match(bio, /body class="bio-body"/)
const blog = htmls.get(join(dist, 'blog', 'index.html'))
assert.equal((blog.match(/data-search=/g) || []).length, posts.length)
const headers = await readFile(join(dist, '_headers'), 'utf8')
const robots = await readFile(join(dist, 'robots.txt'), 'utf8')
if (isIndexable) {
  assert.match(robots, /Allow: \//)
  const sitemap = await readFile(join(dist, 'sitemap.xml'), 'utf8')
  assert.equal((sitemap.match(/<loc>/g) || []).length, pages.length - 1)
  assert.doesNotMatch(headers, /X-Robots-Tag: noindex/)
} else {
  assert.match(headers, /X-Robots-Tag: noindex, nofollow/)
  assert.match(robots, /Disallow: \//)
  await assert.rejects(stat(join(dist, 'sitemap.xml')), /ENOENT/)
}
console.log(
  'Verificado: ' +
    pages.length +
    ' HTML Vue pré-renderizados, links, âncoras, recursos, CTA, SEO, 404 e ' +
    posts.length +
    ' conteúdos no blog.',
)
