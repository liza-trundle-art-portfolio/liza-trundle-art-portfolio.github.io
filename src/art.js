export const categories = [
  { id: 'paintings', label: 'Paintings' },
  { id: 'drawings', label: 'Drawings' },
]

import { order, sizes } from './order.js'

const files = import.meta.glob('./art/{paintings,drawings}/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  query: '?url',
  import: 'default',
})

const rank = ({ category, name }) => {
  const i = order[category].findIndex((f) => f.toLowerCase() === name.toLowerCase())
  return i === -1 ? Infinity : i
}

const real = Object.entries(files)
  .map(([path, src]) => {
    const [, , category, name] = path.split('/')
    return { src, category, name, size: sizes[name] }
  })
  .sort((a, b) => rank(a) - rank(b) || 0)

export const artworks = real

export function blend(paintings, drawings) {
  const mixed = [...paintings.slice(0, 2), ...drawings.slice(0, 2)]
  let p = 2
  let d = 2
  while (p < paintings.length || d < drawings.length) {
    mixed.push(...paintings.slice(p, p + 1), ...drawings.slice(d, d + 2))
    p += 1
    d += 2
  }
  return mixed
}
