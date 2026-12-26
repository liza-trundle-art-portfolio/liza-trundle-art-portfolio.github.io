export const categories = [
  { id: 'paintings', label: 'Paintings' },
  { id: 'drawings', label: 'Drawings' },
]

import pictureSizes from 'virtual:picture-sizes'
import { order } from './order.js'

const files = import.meta.glob('./art/{paintings,drawings}/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const indexOf = (category, name) =>
  order[category].findIndex(([file]) => file.toLowerCase() === name.toLowerCase())

const rank = ({ category, name }) => {
  const i = indexOf(category, name)
  return i === -1 ? Infinity : i
}

const real = Object.entries(files)
  .map(([path, src]) => {
    const [, , category, name] = path.split('/')
    const year = order[category][indexOf(category, name)]?.[1]
    const [width, height] = pictureSizes[`${category}/${name}`] ?? []
    return { src, category, name, year, width, height }
  })
  .sort((a, b) => rank(a) - rank(b) || 0)

export const artworks = real

export function blend(paintings, drawings) {
  const mixed = [...paintings.slice(0, 2), ...drawings.slice(0, 2)]
  let p = 2
  let d = 2
  while (p < paintings.length || d < drawings.length) {
    mixed.push(...paintings.slice(p, p + 2), ...drawings.slice(d, d + 1))
    p += 2
    d += 1
  }
  return mixed
}
