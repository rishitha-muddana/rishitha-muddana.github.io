import { readFile, writeFile } from 'node:fs/promises'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'

// Generate a complete document on both static hosts. No server at runtime.
const vite = await createServer({
  configFile: false,
  esbuild: { jsx: 'automatic' },
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
})

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.tsx')
  const html = await readFile('dist/index.html', 'utf8')
  const slot = '<div id="root"></div>'
  if (!html.includes(slot)) throw new Error('Missing React root in index.html')
  const content = renderToString(createElement(App))
  await writeFile('dist/index.html', html.replace(slot, () => `<div id="root">${content}</div>`))
} finally {
  await vite.close()
}
