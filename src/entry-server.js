import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'
import { pages, notFoundPage } from './routes.js'
import { site } from './config.mjs'

export { pages, notFoundPage, site }
export async function render(path) {
  return renderToString(createSSRApp(App, { path }))
}
