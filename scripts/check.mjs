import {readFile,readdir,stat} from 'node:fs/promises'
import {resolve,join} from 'node:path'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'

const dist=resolve(fileURLToPath(new URL('../dist/',import.meta.url)))
async function files(dir){
  const out=[]
  for(const entry of await readdir(dir,{withFileTypes:true})){
    const path=join(dir,entry.name)
    if(entry.isDirectory())out.push(...await files(path))
    else if(entry.name.endsWith('.html'))out.push(path)
  }
  return out
}
const pages=await files(dist)
assert.equal(pages.length,11,'10 páginas + 404')
for(const file of pages){
  const html=await readFile(file,'utf8')
  assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,'Um H1: '+file)
  assert.match(html,/lang="pt-BR"/)
  assert.match(html,/name="viewport"/)
  for(const [,url] of html.matchAll(/(?:href|src)="(\/[^"#?]*)?(#[^"]*)?"/g)){
    if(!url)continue
    let target=join(dist,url.replace(/^\//,''))
    const info=await stat(target).catch(()=>null)
    assert.ok(info,'Recurso interno ausente: '+url+' em '+file)
    if(info.isDirectory())await stat(join(target,'index.html'))
  }
}
const home=await readFile(join(dist,'index.html'),'utf8')
assert.match(home,/Médico generalista/)
assert.match(home,/adultos e idosos/)
assert.match(home,/wa\.me\/5586994137401/)
assert.match(home,/192 \(SAMU\)/)
const bio=await readFile(join(dist,'bio','index.html'),'utf8')
assert.match(bio,/Consultar valor e horários/)
const blog=await readFile(join(dist,'blog','index.html'),'utf8')
assert.equal((blog.match(/data-search=/g)||[]).length,18)
console.log('Verificado: '+pages.length+' HTML, links internos, recursos, CTA, cadastro e 18 conteúdos no blog.')
