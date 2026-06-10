import { createSSRApp } from 'vue'

import App from './App.vue'

// Make sure this happens before components get created
import "@lit-labs/ssr-client/lit-element-hydrate-support.js"

// SSR requires a fresh app instance per request, therefore we export a function
// that creates a fresh app instance. If using Vuex, we'd also be creating a
// fresh store here.
export function createApp() {
  const app = createSSRApp(App)
  return { app }
}
