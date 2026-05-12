/**
 * Image optimizer for SAH Architects.
 *
 * Reads the originals in `img/` (the source-of-truth folder kept outside
 * `public/`) and produces optimized variants in `public/img/Buildings|Interior/`:
 *
 *   {name}.jpg                  – fallback at 1600w, q=82, mozjpeg
 *   {name}-{w}.webp              – WebP at 640w / 960w / 1280w / 1600w / 1920w
 *
 * Idempotent. Skips a target if it already exists and is newer than the
 * source. Run with `node scripts/optimize-images.mjs` (`--force` to rebuild).
 */

import { readdir, mkdir, stat } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\//, '')), '..')
const SOURCE_DIR = path.join(ROOT, 'img')
const OUT_DIR = path.join(ROOT, 'public', 'img')
const WIDTHS = [640, 960, 1280, 1600, 1920]
const FALLBACK_WIDTH = 1600
const FORCE = process.argv.includes('--force')

const CATEGORIES = ['Buildings', 'Interior']

function ext(name) {
  return path.extname(name).toLowerCase()
}

function stripExt(name) {
  return name.replace(/\.[^.]+$/, '')
}

async function needsRebuild(srcPath, outPath) {
  if (FORCE) return true
  if (!existsSync(outPath)) return true
  const [s, o] = await Promise.all([stat(srcPath), stat(outPath)])
  return s.mtimeMs > o.mtimeMs
}

async function process_image(srcPath, outDir, base) {
  await mkdir(outDir, { recursive: true })
  const sourceBuffer = await sharp(srcPath).rotate().toBuffer()
  const meta = await sharp(sourceBuffer).metadata()
  const sourceWidth = meta.width ?? FALLBACK_WIDTH
  const widths = WIDTHS.filter((w) => w <= sourceWidth).concat(
    sourceWidth < Math.min(...WIDTHS) ? [sourceWidth] : []
  )

  const fallbackPath = path.join(outDir, `${base}.jpg`)
  const fallbackWidth = Math.min(FALLBACK_WIDTH, sourceWidth)
  if (await needsRebuild(srcPath, fallbackPath)) {
    await sharp(sourceBuffer)
      .resize({ width: fallbackWidth, withoutEnlargement: true })
      .jpeg({ quality: 82, mozjpeg: true, progressive: true })
      .toFile(fallbackPath)
  }

  const reports = []
  for (const w of widths) {
    const webpPath = path.join(outDir, `${base}-${w}.webp`)
    if (await needsRebuild(srcPath, webpPath)) {
      await sharp(sourceBuffer)
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: 80, effort: 5 })
        .toFile(webpPath)
    }
    const { size } = await stat(webpPath)
    reports.push({ width: w, bytes: size })
  }

  const { size: fallbackBytes } = await stat(fallbackPath)
  return { fallbackBytes, reports }
}

async function processCategory(category) {
  const srcDir = path.join(SOURCE_DIR, category)
  const outDir = path.join(OUT_DIR, category)
  const entries = (await readdir(srcDir)).filter((f) => ['.jpg', '.jpeg', '.png'].includes(ext(f)))
  let totalSrc = 0
  let totalFallback = 0
  let totalWebp = 0

  for (const file of entries) {
    const srcPath = path.join(srcDir, file)
    const base = stripExt(file)
    const { size } = await stat(srcPath)
    const { fallbackBytes, reports } = await process_image(srcPath, outDir, base)
    totalSrc += size
    totalFallback += fallbackBytes
    totalWebp += reports.reduce((sum, r) => sum + r.bytes, 0)
    const kb = (n) => `${Math.round(n / 1024)}KB`
    const sizes = reports.map((r) => `${r.width}=${kb(r.bytes)}`).join(' ')
    console.log(`  ${file}  src=${kb(size)} jpg=${kb(fallbackBytes)} webp[${sizes}]`)
  }

  console.log(
    `  Σ ${category}: src=${(totalSrc / 1024 / 1024).toFixed(1)}MB  ` +
      `jpg=${(totalFallback / 1024 / 1024).toFixed(1)}MB  ` +
      `webp(all widths)=${(totalWebp / 1024 / 1024).toFixed(1)}MB`
  )
  return { totalSrc, totalFallback, totalWebp }
}

async function main() {
  console.log(`Optimizing images. force=${FORCE}`)
  const totals = { totalSrc: 0, totalFallback: 0, totalWebp: 0 }
  for (const cat of CATEGORIES) {
    console.log(`\n${cat}/`)
    const t = await processCategory(cat)
    totals.totalSrc += t.totalSrc
    totals.totalFallback += t.totalFallback
    totals.totalWebp += t.totalWebp
  }
  console.log('\nDone.')
  console.log(
    `Originals : ${(totals.totalSrc / 1024 / 1024).toFixed(1)} MB\n` +
      `JPG fallback (${FALLBACK_WIDTH}w q=82) : ${(totals.totalFallback / 1024 / 1024).toFixed(1)} MB\n` +
      `WebP all widths combined : ${(totals.totalWebp / 1024 / 1024).toFixed(1)} MB`
  )
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
