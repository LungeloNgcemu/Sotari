interface CompressOptions {
  /** Longest-edge cap in pixels. */
  maxDim?: number
  /** 0–1 encoder quality. */
  quality?: number
}

/**
 * Downscale + re-encode an image in the browser BEFORE upload, so Supabase
 * Storage stays small (keeps the free tier alive far longer).
 *
 * - Caps the longest edge (default 1600px — plenty for web + lightbox)
 * - Re-encodes to WebP (falls back to JPEG where WebP isn't supported)
 * - Respects EXIF orientation (phone photos won't come out rotated)
 * - Falls back to the ORIGINAL file if anything fails or compression
 *   wouldn't actually make it smaller.
 */
export async function compressImage(
  file: File,
  { maxDim = 1600, quality = 0.8 }: CompressOptions = {},
): Promise<File> {
  // Skip non-images and animated GIFs (canvas would flatten them).
  if (!file.type.startsWith('image/') || file.type === 'image/gif') return file

  let src: {
    draw: CanvasImageSource
    width: number
    height: number
    done: () => void
  }
  try {
    src = await loadImageSource(file)
  } catch {
    return file // couldn't decode — upload the original rather than lose it
  }

  try {
    const { draw, width, height } = src
    if (!width || !height) return file

    const scale = Math.min(1, maxDim / Math.max(width, height))
    const w = Math.max(1, Math.round(width * scale))
    const h = Math.max(1, Math.round(height * scale))

    const canvas = document.createElement('canvas')
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d')
    if (!ctx) return file
    ctx.drawImage(draw, 0, 0, w, h)

    let blob = await toBlob(canvas, 'image/webp', quality)
    let ext = 'webp'
    if (!blob) {
      blob = await toBlob(canvas, 'image/jpeg', quality)
      ext = 'jpg'
    }
    // If it didn't help (already small / tiny image), keep the original.
    if (!blob || blob.size >= file.size) return file

    const base = file.name.replace(/\.[^.]+$/, '') || 'image'
    return new File([blob], `${base}.${ext}`, { type: blob.type })
  } finally {
    src.done()
  }
}

function toBlob(
  canvas: HTMLCanvasElement,
  type: string,
  quality: number,
): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob((b) => resolve(b), type, quality))
}

async function loadImageSource(file: File) {
  // Preferred: createImageBitmap honours EXIF orientation.
  if ('createImageBitmap' in window) {
    try {
      const bmp = await createImageBitmap(file, {
        imageOrientation: 'from-image',
      } as ImageBitmapOptions)
      return {
        draw: bmp as CanvasImageSource,
        width: bmp.width,
        height: bmp.height,
        done: () => bmp.close(),
      }
    } catch {
      /* fall through to <img> */
    }
  }

  const url = URL.createObjectURL(file)
  const img = new Image()
  img.src = url
  await img.decode()
  return {
    draw: img as CanvasImageSource,
    width: img.naturalWidth,
    height: img.naturalHeight,
    done: () => URL.revokeObjectURL(url),
  }
}
