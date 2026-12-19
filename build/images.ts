import { mkdirSync, writeFileSync } from 'node:fs'
import sharp from 'sharp'

/**
 * Downloads the temporary stock photos from Unsplash (https://unsplash.com/license) at every width the site uses,
 * and renders the Open Graph preview. Run with `node build/images.ts` after changing the list.
 * Replace the files with real clinic photography before launch and update src/data/images.ts.
 */
const OUT = 'public/images'

interface Photo {
  file: string
  id: string
  /** Height / width. */
  ratio: number
  widths: Array<number>
}

const LANDSCAPE = { ratio: 2 / 3, widths: [640, 1400] }

const PHOTOS: Array<Photo> = [
  { file: 'hero-clinic', id: '1629909613654-28e377c37b09', ratio: 5 / 4, widths: [640, 1080] },
  { file: 'smile-closeup', id: '1489278353717-f64c6ee8a4d2', ...LANDSCAPE },
  { file: 'smile-result', id: '1655807946138-811bb2340d34', ratio: 1, widths: [640, 1200] },
  { file: 'aligner-case', id: '1564420228450-d9a5bc8d6565', ...LANDSCAPE },
  { file: 'toothbrush', id: '1609840112855-9ab5ad8f66e4', ratio: 1, widths: [400] },
  { file: 'clinic-room', id: '1609207825181-52d3214556dd', ...LANDSCAPE },
  { file: 'treatment-room', id: '1629909615184-74f495363b67', ...LANDSCAPE },
  { file: 'dental-equipment', id: '1598256989800-fe5f95da9787', ...LANDSCAPE },
  { file: 'dental-exam', id: '1606811971618-4486d14f3f99', ...LANDSCAPE },
  { file: 'dental-tools', id: '1606265752439-1f18756aa5fc', ...LANDSCAPE },
  { file: 'xray-review', id: '1588776814546-1ffcf47267a5', ...LANDSCAPE },
  { file: 'clear-aligners', id: '1609840114035-3c981b782dfe', ...LANDSCAPE },
  { file: 'implant-model', id: '1593022356769-11f762e25ed9', ...LANDSCAPE },
  { file: 'preventive-care', id: '1607613009820-a29f7bb81c04', ...LANDSCAPE },
  { file: 'prosthetic-model', id: '1468493858157-0da44aaf1d13', ...LANDSCAPE },
  { file: 'dental-imaging', id: '1600170311833-c2cf5280ce49', ...LANDSCAPE },
  { file: 'patient-treatment', id: '1667133295315-820bb6481730', ...LANDSCAPE },
  { file: 'consultation', id: '1606811841689-23dfddce3e95', ...LANDSCAPE }
]

const download = async ({ file, id, ratio, widths }: Photo) => {
  for (const width of widths) {
    const url = `https://images.unsplash.com/photo-${id}?w=${width}&h=${Math.round(width * ratio)}&fit=crop&crop=entropy&fm=webp&q=72`
    const response = await fetch(url)
    if (!response.ok) throw new Error(`${response.status} for ${file} (${id})`)
    writeFileSync(`${OUT}/${file}-${width}.webp`, Buffer.from(await response.arrayBuffer()))
  }
  console.info(`✓ ${file}`)
}

/** 1200 by 630: the hero photo under a dark veil, with the name and a neon smile. */
const renderOgImage = async () => {
  const photo = await sharp(`${OUT}/clinic-room-1400.webp`).resize(1200, 630, { fit: 'cover' }).toBuffer()
  const overlay = Buffer.from(`
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="veil" x1="0" x2="1">
          <stop offset="0" stop-color="#05080f" stop-opacity="0.94"/>
          <stop offset="0.6" stop-color="#05080f" stop-opacity="0.78"/>
          <stop offset="1" stop-color="#05080f" stop-opacity="0.35"/>
        </linearGradient>
        <filter id="glow" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="9" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <rect width="1200" height="630" fill="url(#veil)"/>
      <text x="88" y="250" font-family="Segoe UI, Arial, sans-serif" font-size="40" font-weight="500" fill="#9fb0c8" letter-spacing="6">GLDANI’S</text>
      <text x="80" y="370" font-family="Segoe UI, Arial, sans-serif" font-size="150" font-weight="800" fill="#ffffff" letter-spacing="-4">smile</text>
      <path d="M96 412 Q262 500 428 412" fill="none" stroke="#3cf2dc" stroke-width="10" stroke-linecap="round" filter="url(#glow)"/>
      <text x="88" y="540" font-family="Segoe UI, Arial, sans-serif" font-size="34" fill="#dfe7f3">Dental clinic · 23 Ilia Vekua St, Gldani, Tbilisi</text>
    </svg>`)

  await sharp(photo).composite([{ input: overlay }]).jpeg({ quality: 82 }).toFile(`${OUT}/og-image.jpg`)
  console.info('✓ og-image')
}

mkdirSync(OUT, { recursive: true })
for (const photo of PHOTOS) await download(photo)
await renderOgImage()
