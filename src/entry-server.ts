import { renderToWebStream } from 'vue/server-renderer'
import { createApp } from './main'
import "./register-components"
import { RenderResultReadable } from '@lit-labs/ssr/lib/render-result-readable.js'
import { html } from 'lit'
import { unsafeHTML } from 'lit/directives/unsafe-html.js'
import { render as litRender } from '@lit-labs/ssr'

export async function render(_url: string) {
  const { app } = createApp()

  const ctx = {}

  // Vue must finish before Lit can run — drain its web stream to a string.
  const vueStream = renderToWebStream(app, ctx)
  const appHtml = await new Response(vueStream).text()

  // Deep-render the custom elements Vue emitted as shallow tags.
  const litResult = litRender(html`${unsafeHTML(appHtml)}`)
  // RenderResultReadable is a Node Readable → async-iterable → for-await works.
  return { stream: new RenderResultReadable(litResult) }
}
