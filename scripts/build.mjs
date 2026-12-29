import {mkdir,writeFile,cp} from 'node:fs/promises'
import {join,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {site} from '../src/config.mjs'
import * as t from '../src/templates.mjs'

const root=resolve(fileURLToPath(new URL('..',import.meta.url)))
const dist=join(root,'dist')
const suffix=' | Dr. Petrone Bandeira · CRM-PI 12781'
const pages=[
  ['/', 'Consulta médica online para adultos e idosos', 'Médico generalista. Consulta por vídeo em todo o Brasil para avaliação de sintomas, exames, prevenção e acompanhamento da saúde.',t.home],
  ['/teleconsulta/', 'Teleconsulta: como funciona', 'Entenda o atendimento médico online, quem pode agendar, as etapas e as condições da consulta.',t.teleconsulta],
  ['/sobre/', 'Sobre o médico', 'Conheça a formação, trajetória e atuação do Dr. Petrone Bandeira, médico generalista formado pela UFPI.',t.sobre],
  ['/blog/', 'Blog de saúde', 'Conteúdos educativos sobre consulta, sintomas, exames, prevenção e medicamentos.',t.blog],
  ['/academico/', 'Pesquisa e consultoria acadêmica', 'Consultoria em análise de dados e pesquisa em saúde, publicações e livro em preparação.',t.academico],
  ['/check-up/', 'Check-up e prevenção', 'Saiba como uma avaliação médica pode ajudar a organizar seus cuidados de prevenção.',t.checkup],
  ['/renovacao-de-receita/', 'Acompanhamento e renovação de receita', 'Entenda como funciona a avaliação médica de medicamentos e receitas.',t.renovacao],
  ['/devolucao/', 'Cancelamento e devolução', 'Entenda as condições da consulta, remarcação, devolução e retorno.',t.devolucao],
  ['/privacidade/', 'Privacidade', 'Informações sobre navegação e canais externos de contato.',t.privacidade],
  ['/bio/', 'Links e contato', 'Consulta médica online com o Dr. Petrone Bandeira. Encontre os links para atendimento e informações.',t.bio,true],
]

await mkdir(dist,{recursive:true})
await cp(join(root,'public'),dist,{recursive:true})
for(const [path,title,description,render,bioPage] of pages){
  const dir=join(dist,path.replace(/^\//,''))
  await mkdir(dir,{recursive:true})
  await writeFile(join(dir,'index.html'),t.layout({path,title:title+suffix,description,body:render(),bioPage}),'utf8')
}
await writeFile(join(dist,'404.html'),t.layout({path:'/404.html',title:'Página não encontrada'+suffix,description:'Página indisponível.',body:t.notFound(),notFound:true}),'utf8')
await writeFile(join(dist,'_headers'),`/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
${site.indexable?'':'  X-Robots-Tag: noindex, nofollow\n'}`,'utf8')
await writeFile(join(dist,'robots.txt'),site.indexable?`User-agent: *\nAllow: /\nSitemap: ${site.origin}/sitemap.xml\n`:'User-agent: *\nDisallow: /\n','utf8')
if(site.indexable){
  await writeFile(join(dist,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(([path])=>`<url><loc>${t.esc(site.origin+path)}</loc></url>`).join('')}</urlset>\n`,'utf8')
}
console.log('Build concluída: '+pages.length+' páginas, 404 e recursos estáticos em dist/.')
