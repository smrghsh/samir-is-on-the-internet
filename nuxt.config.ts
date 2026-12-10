import glsl from 'vite-plugin-glsl'

// data/cv-data.js is a browser script (a verbatim copy from the cv repo) that
// ends in `window.CV = CV`. Wrap it as an ES module at build time, with a local
// stand-in `window`, so it can be imported on the server too. (Evaluating its
// source at runtime with new Function is refused by Cloudflare Workers.)
const cvDataModule = () => ({
  name: 'cv-data-module',
  enforce: 'pre' as const,
  transform(code: string, id: string) {
    if (!id.split('?')[0].endsWith('/data/cv-data.js')) return
    return { code: `const window = {};\n${code}\nexport default window.CV;\n`, map: null }
  },
})

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  vite: {
    plugins: [glsl(), cvDataModule()],
  },
  modules: ['@nuxt/content'],
  build: {
    transpile: ['three', 'lil-gui'],
  },
  content: {
    contentHead: false,
  },
  css: ['assets/styles/site.css'],
  // DevTools overlay disabled: its z-index 2147483647 covers the lil-gui panel.
  devtools: { enabled: false },
  app: {
    head: {
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' }],
    },
  },
})
