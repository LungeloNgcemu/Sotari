/**
 * One-time image optimizer for the Sotari site.
 * Resizes large photos down to web-friendly dimensions and recompresses them
 * in place, dramatically reducing payload (and fixing slow / failed loads).
 *
 *   node scripts/optimize-images.mjs
 */
import { readdirSync, statSync, readFileSync, writeFileSync } from 'node:fs'
import { join, extname } from 'node:path'
import sharp from 'sharp'

const ROOTS = ['public/gallery', 'public/founder']
const MAX_WIDTH = 1600
const QUALITY = 78

function walk(dir) {
  const out = []
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) out.push(...walk(p))
    else if (/\.(jpe?g|png)$/i.test(name)) out.push(p)
  }
  return out
}

const files = ROOTS.flatMap((r) => walk(r))
let beforeTotal = 0
let afterTotal = 0
let processed = 0

for (const file of files) {
  const before = statSync(file).size
  beforeTotal += before
  try {
    const input = readFileSync(file)
    const isPng = extname(file).toLowerCase() === '.png'
    let pipeline = sharp(input)
      .rotate() // respect EXIF orientation before stripping metadata
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })

    pipeline = isPng
      ? pipeline.png({ quality: QUALITY, compressionLevel: 9, palette: true })
      : pipeline.jpeg({ quality: QUALITY, mozjpeg: true })

    const output = await pipeline.toBuffer()

    // Only write if we actually saved space.
    if (output.length < before) {
      writeFileSync(file, output)
      afterTotal += output.length
    } else {
      afterTotal += before
    }
    processed++
    if (processed % 50 === 0) console.log(`  …${processed}/${files.length}`)
  } catch (err) {
    afterTotal += before
    console.warn(`  ! skipped ${file}: ${err.message}`)
  }
}

const mb = (n) => (n / 1024 / 1024).toFixed(1) + 'MB'
console.log(`\nOptimized ${processed}/${files.length} images`)
console.log(`Before: ${mb(beforeTotal)}  →  After: ${mb(afterTotal)}`)
console.log(`Saved:  ${mb(beforeTotal - afterTotal)} (${Math.round(
  (1 - afterTotal / beforeTotal) * 100,
)}% smaller)`)
