const menu = document.querySelector('.menu-toggle')
const nav = document.querySelector('#nav')
function closeMenu(){
  if (!menu || !nav) return
  menu.setAttribute('aria-expanded','false')
  menu.setAttribute('aria-label','Abrir menu')
  nav.classList.remove('is-open')
}
if(menu && nav){
  menu.addEventListener('click',()=>{
    const open=menu.getAttribute('aria-expanded')!=='true'
    menu.setAttribute('aria-expanded',String(open))
    menu.setAttribute('aria-label',open?'Fechar menu':'Abrir menu')
    nav.classList.toggle('is-open',open)
  })
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu))
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus()}})
  window.matchMedia('(min-width: 901px)').addEventListener('change',closeMenu)
}

const search=document.querySelector('#blog-search')
if(search){
  const chips=[...document.querySelectorAll('[data-category-filter]')]
  const cards=[...document.querySelectorAll('[data-category][data-search]')]
  const count=document.querySelector('#result-count')
  const empty=document.querySelector('#no-results')
  const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()
  let selected='Todos'
  function filter(){
    const term=normalize(search.value)
    let visible=0
    for(const card of cards){
      const matches=(selected==='Todos'||card.dataset.category===selected)&&normalize(card.dataset.search).includes(term)
      card.hidden=!matches
      if(matches)visible++
    }
    count.textContent=visible+' '+(visible===1?'conteúdo':'conteúdos')
    empty.hidden=visible!==0
  }
  chips.forEach(chip=>chip.addEventListener('click',()=>{
    selected=chip.dataset.categoryFilter
    chips.forEach(c=>c.setAttribute('aria-pressed',String(c===chip)))
    filter()
  }))
  search.addEventListener('input',filter)
  filter()
}
