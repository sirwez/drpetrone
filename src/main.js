import { createApp, createSSRApp } from 'vue'
import App from './App.vue'
import { getPage } from './routes.js'
import { site } from './config.mjs'

const root = document.getElementById('app')
const path = root.dataset.path || window.location.pathname
const page = getPage(path)
if (page.bioPage) document.body.classList.add('bio-body')
if (root.hasAttribute('data-ssr')) {
  createSSRApp(App, { path }).mount(root)
} else {
  // No servidor de desenvolvimento, não há HTML pré-renderizado.
  document.title = page.title + ' | ' + site.name + ' · ' + site.crm
  createApp(App, { path }).mount(root)
}
