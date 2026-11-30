const supportedTypes = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif'])
const maxFileSize = 15 * 1024 * 1024
const maxSide = 1600

// Decode and resize in the browser. Only the resulting still image is saved.
export async function prepareGuidePhoto(file, { side = maxSide, type = 'image/webp', quality = 0.86 } = {}) {
  if (!supportedTypes.has(file.type)) throw new Error('Choose a JPEG, PNG, WebP, or GIF image.')
  if (file.size > maxFileSize) throw new Error('Choose an image under 15 MB.')
  const bitmap = await createImageBitmap(file)
  try {
    const scale = Math.min(1, side / Math.max(bitmap.width, bitmap.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.max(1, Math.round(bitmap.width * scale))
    canvas.height = Math.max(1, Math.round(bitmap.height * scale))
    const context = canvas.getContext('2d', { alpha: type !== 'image/jpeg' })
    if (type === 'image/jpeg') {
      context.fillStyle = '#fff'
      context.fillRect(0, 0, canvas.width, canvas.height)
    }
    context.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    const blob = await new Promise((resolve, reject) => {
      canvas.toBlob(value => value ? resolve(value) : reject(new Error('Could not resize this image.')), type, quality)
    })
    return { blob, width: canvas.width, height: canvas.height, description: '' }
  } finally {
    bitmap.close()
  }
}

