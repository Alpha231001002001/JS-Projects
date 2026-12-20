import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

const dist = resolve('dist')
const index = resolve(dist, 'index.html')
let html = await readFile(index, 'utf8')
const script = html.match(/<script\b[^>]*\bsrc="([^"]+)"[^>]*><\/script>/)
const style = html.match(/<link\b[^>]*\brel="stylesheet"[^>]*\bhref="([^"]+)"[^>]*>/)
if (!script || !style) throw new Error('Expected a built script and stylesheet')
const assetPath = url => resolve(dist, url.replace(/^\//, ''))
const js = await readFile(assetPath(script[1]), 'utf8')
const css = await readFile(assetPath(style[1]), 'utf8')
html = html.replace(script[0], () => `<script type="module">${js.replace(/<\/script/gi, '<\\/script')}</script>`)
html = html.replace(style[0], () => `<style>${css.replace(/<\/style/gi, '<\\/style')}</style>`)
await writeFile(index, html)
console.log('Created self-contained dist/index.html')
