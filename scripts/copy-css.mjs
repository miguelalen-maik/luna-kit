// Copia los CSS a dist/ tras compilar: tokens.css y styles.css (tokens + componentes)
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const src = p => new URL(`../src/styles/${p}`, import.meta.url)
const dist = p => new URL(`../dist/${p}`, import.meta.url)
mkdirSync(dist(''), { recursive: true })
copyFileSync(src('tokens.css'), dist('tokens.css'))
writeFileSync(dist('styles.css'), readFileSync(src('tokens.css'), 'utf8') + '\n' + readFileSync(src('components.css'), 'utf8'))
console.log('dist/tokens.css y dist/styles.css listos')
