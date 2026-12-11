import sharp from 'sharp'
import { readFile, writeFile, mkdir, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const manifest = JSON.parse(await readFile(new URL('./image-compression-manifest.json', import.meta.url), 'utf8'))
const results = []
for (const asset of manifest) {
  const source = path.join(root, asset.source)
  const output = path.join(root, asset.output)
  await mkdir(path.dirname(output), { recursive: true })
  const before = await stat(source)
  const original = await sharp(source).metadata()
  const info = await sharp(source)
    .rotate()
    .resize({ width: asset.maxEdge, height: asset.maxEdge, fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 84, effort: 6, smartSubsample: true })
    .toFile(output)
  results.push({ ...asset, before: before.size, after: info.size, originalWidth: original.width, originalHeight: original.height, width: info.width, height: info.height })
}
const totals = results.reduce((sum, row) => ({ before: sum.before + row.before, after: sum.after + row.after }), { before: 0, after: 0 })
const percent = (before, after) => `${((1 - after / before) * 100).toFixed(1)}%`
const kb = (size) => `${(size / 1000).toFixed(1)} KB`
const mb = (size) => `${(size / 1000000).toFixed(2)} MB`
const report = [
  '# Website image compression', '',
  `${results.length} referenced images: **${mb(totals.before)} → ${mb(totals.after)} (${percent(totals.before, totals.after)} smaller)**.`, '',
  'Original files are retained. WebP quality: 84. Proportions and full image content are preserved; no cropping. Gallery and service photos have a maximum edge of 1600px; other assets have a maximum edge of 1920px. Images smaller than these limits are not enlarged.', '',
  'Totals are for these source files, not a single page download. Files are local until deployment; no CDN objects are overwritten.', '',
  '| Original | WebP | Before | After | Reduction | Dimensions before → after |',
  '| --- | --- | ---: | ---: | ---: | --- |',
  ...results.map((r) => `| ${r.source} | ${r.output} | ${kb(r.before)} | ${kb(r.after)} | ${percent(r.before, r.after)} | ${r.originalWidth}×${r.originalHeight} → ${r.width}×${r.height} |`), '',
].join('\n')
await mkdir(path.join(root, 'docs'), { recursive: true })
await writeFile(path.join(root, 'docs/IMAGE_COMPRESSION_REPORT.md'), report)
await writeFile('/tmp/rone-image-compression-results.json', JSON.stringify({ totals, results }, null, 2))
console.log(`${results.length} images: ${mb(totals.before)} → ${mb(totals.after)}, ${percent(totals.before, totals.after)} reduction`)
for (const r of results.filter((r) => r.after >= r.before)) console.log(`Larger output: ${r.output}: ${kb(r.before)} → ${kb(r.after)}`)
