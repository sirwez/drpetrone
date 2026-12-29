import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'vite'

const root = resolve(fileURLToPath(new URL('..', import.meta.url)))
const dist = join(root, 'dist')
const ssrDir = join(root, '.ssr')
const esc = (value) =>
  String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')

await build({ root, build: { outDir: dist, emptyOutDir: true } })
await build({
  root,
  build: {
    ssr: 'src/entry-server.js',
    outDir: ssrDir,
    emptyOutDir: true,
    copyPublicDir: false,
  },
})

const { pages, notFoundPage, site, render } = await import(
  pathToFileURL(join(ssrDir, 'entry-server.js')).href
)
const template = await readFile(join(dist, 'index.html'), 'utf8')
if (
  !template.includes('<div id="app"></div>') ||
  !template.includes('<!-- PAGE_META_START -->')
) {
  throw new Error('Modelo HTML não contém os marcadores obrigatórios.')
}
function meta(page) {
  const title = esc(page.title + ' | ' + site.name + ' · ' + site.crm)
  const description = esc(page.description)
  const pageUrl = site.origin && !page.notFound ? site.origin + page.path : ''
  const structured = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.legalName,
    jobTitle: 'Médico generalista',
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'Universidade Federal do Piauí',
    },
    identifier: {
      '@type': 'PropertyValue',
      propertyID: 'CRM-PI',
      value: site.crm.replace('CRM-PI ', ''),
    },
    sameAs: [site.instagram, site.tiktok],
    ...(site.origin
      ? {
          url: site.origin + '/',
          image: site.origin + '/images/petrone-retrato.webp',
        }
      : {}),
  }
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}">`,
    `<meta name="robots" content="${site.indexable && !page.notFound ? 'index,follow' : 'noindex,nofollow'}">`,
    '<meta property="og:type" content="website">',
    '<meta property="og:locale" content="pt_BR">',
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${description}">`,
    ...(pageUrl
      ? [
          `<meta property="og:url" content="${esc(pageUrl)}">`,
          `<meta property="og:image" content="${esc(site.origin)}/images/petrone-retrato.webp">`,
          `<link rel="canonical" href="${esc(pageUrl)}">`,
        ]
      : []),
    `<script type="application/ld+json">${JSON.stringify(structured).replaceAll('<', '\\u003c')}</script>`,
  ].join('\n    ')
}
for (const page of [...pages, notFoundPage]) {
  const content = await render(page.path)
  let html = template
    .replace(/<!-- PAGE_META_START -->[\s\S]*?<!-- PAGE_META_END -->/, () =>
      meta(page),
    )
    .replace(
      '<div id="app"></div>',
      () =>
        `<div id="app" data-ssr data-path="${esc(page.path)}">${content}</div>`,
    )
  if (page.bioPage) html = html.replace('<body>', '<body class="bio-body">')
  const dir = page.notFound ? dist : join(dist, page.path.replace(/^\//, ''))
  await mkdir(dir, { recursive: true })
  await writeFile(
    join(dir, page.notFound ? '404.html' : 'index.html'),
    html,
    'utf8',
  )
}
await writeFile(
  join(dist, '_headers'),
  `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
${site.indexable ? '' : '  X-Robots-Tag: noindex, nofollow\n'}`,
  'utf8',
)
await writeFile(
  join(dist, 'robots.txt'),
  site.indexable
    ? `User-agent: *\nAllow: /\nSitemap: ${site.origin}/sitemap.xml\n`
    : 'User-agent: *\nDisallow: /\n',
  'utf8',
)
if (site.indexable) {
  await writeFile(
    join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(({ path }) => `<url><loc>${esc(site.origin + path)}</loc></url>`).join('')}</urlset>\n`,
    'utf8',
  )
}
console.log(
  `Build concluída: ${pages.length} páginas Vue pré-renderizadas, 404 e recursos estáticos em dist/.`,
)
