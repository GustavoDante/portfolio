import { readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'

process.env.NODE_ENV = 'production'

const resolveFromRoot = (path) =>
  fileURLToPath(new URL(`../${path}`, import.meta.url))

const placeholders = {
  title: /<title>[\s\S]*?<\/title>/,
  description: /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
  headEnd: /<\/head>/,
  root: /<div id="root"><\/div>/,
}

const verificationComment =
  /[ \t]*<!--\s*facebook-domain-verification[\s\S]*?-->\r?\n?/

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function replaceRequired(source, name, replacement) {
  const pattern = placeholders[name]
  if (!pattern.test(source)) {
    throw new Error(`Placeholder "${name}" not found in dist/index.html`)
  }
  return source.replace(pattern, () => replacement)
}

function buildPage(template, page, { html, styles }) {
  if (!html.trim()) {
    throw new Error(`Empty HTML rendered for ${page.path}`)
  }

  const robots = page.noIndex ? '<meta name="robots" content="noindex">' : ''
  const replacements = {
    title: `<title>${escapeHtml(page.title)}</title>`,
    description: `<meta name="description" content="${escapeHtml(page.description)}" />`,
    headEnd: `${robots}${styles}</head>`,
    root: `<div id="root">${html}</div>`,
  }

  return Object.entries(replacements).reduce(
    (document, [name, replacement]) =>
      replaceRequired(document, name, replacement),
    template.replace(verificationComment, ''),
  )
}

function buildNoScript(company, pages) {
  const links = pages
    .map(
      (page) =>
        `<li><a href="${page.path}">${escapeHtml(page.title.split(' | ')[0])}</a></li>`,
    )
    .join('')

  return [
    '<noscript>',
    `<p>${escapeHtml(company.legalName)} (${escapeHtml(company.professionalName)}), CNPJ ${escapeHtml(company.cnpj)}, ${escapeHtml(company.city)}</p>`,
    `<p>E-mail: <a href="mailto:${escapeHtml(company.email)}">${escapeHtml(company.email)}</a></p>`,
    `<p>Telefone: <a href="${escapeHtml(company.phoneHref)}">${escapeHtml(company.phone)}</a></p>`,
    `<ul>${links}</ul>`,
    '</noscript>',
  ].join('')
}

const serverDir = resolveFromRoot('dist-ssr')
const { render, company, legalPages, staticPages } = await import(
  pathToFileURL(resolveFromRoot('dist-ssr/entry-server.js')).href
)

const indexPath = resolveFromRoot('dist/index.html')
const template = await readFile(indexPath, 'utf-8')

for (const page of staticPages) {
  await writeFile(
    resolveFromRoot(`dist/${page.fileName}`),
    buildPage(template, page, render(page.path)),
  )
}

await writeFile(
  indexPath,
  replaceRequired(
    template,
    'root',
    `<div id="root"></div>${buildNoScript(company, legalPages)}`,
  ),
)

await rm(serverDir, { recursive: true, force: true })
