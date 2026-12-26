// Reads each picture's width and height when the site is built, so the page can
// save the right amount of space for it before it downloads.
import { readdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { imageSizeFromFile } from 'image-size/fromFile'

const art = fileURLToPath(new URL('./src/art/', import.meta.url))
const id = 'virtual:picture-sizes'

export default function pictureSizes() {
  return {
    name: 'picture-sizes',
    resolveId: (source) => (source === id ? '\0' + id : null),
    async load(source) {
      if (source !== '\0' + id) return null
      const sizes = {}
      for (const category of ['paintings', 'drawings']) {
        for (const name of await readdir(art + category)) {
          if (!/\.(jpe?g|png|webp)$/i.test(name)) continue
          const { width, height, orientation } = await imageSizeFromFile(`${art}${category}/${name}`)
          sizes[`${category}/${name}`] = orientation >= 5 ? [height, width] : [width, height]
        }
      }
      return `export default ${JSON.stringify(sizes)}`
    },
  }
}
