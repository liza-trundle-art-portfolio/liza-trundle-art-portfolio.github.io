import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { artworks, categories } from './art.js'

const seen = new Set()

const MAX_WAIT = 8000
let firstVisit = true

let firstScreen = Infinity

const kept = []
function preloadTabs() {
  for (const { id } of categories) {
    for (const { src } of artworks.filter((a) => a.category === id).slice(0, firstScreen)) {
      if (seen.has(src)) continue
      const img = new Image()
      img.src = src
      img.decode().then(() => seen.add(src), () => {})
      kept.push(img)
    }
  }
}

export default function Gallery({ works }) {
  const [open, setOpen] = useState(null)
  const [ready, setReady] = useState(() => works.slice(0, firstScreen).every((w) => seen.has(w.src)))
  const [coverPage] = useState(firstVisit)
  const dialog = useRef(null)
  const list = useRef(null)

  useLayoutEffect(() => {
    const setSpan = (el) => el.parentElement.style.setProperty('--span', Math.ceil(el.offsetHeight) + 12)
    const observer = new ResizeObserver((entries) => entries.forEach((e) => setSpan(e.target)))
    const tiles = [...(list.current?.querySelectorAll('li > button') ?? [])]
    tiles.forEach(setSpan)
    tiles.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [works.length])

  useLayoutEffect(() => {
    if (ready) return
    let current = true
    const visible = [...(list.current?.querySelectorAll('img') ?? [])].filter(
      (img) => img.getBoundingClientRect().top < window.innerHeight,
    )
    const finish = () => {
      if (!current) return
      setReady(true)
      if (!firstVisit) return
      firstVisit = false
      firstScreen = visible.length + 2
      preloadTabs()
    }
    Promise.all(visible.map((img) => img.decode().catch(() => {}))).then(finish)
    const timer = setTimeout(finish, MAX_WAIT)
    return () => {
      current = false
      clearTimeout(timer)
    }
  }, [])

  useEffect(() => {
    if (open !== null && !dialog.current.open) {
      dialog.current.showModal()
      dialog.current.focus()
    }
  }, [open])

  const step = (n) => setOpen((i) => (i + n + works.length) % works.length)
  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }

  const show = (e, src) => {
    seen.add(src)
    e.currentTarget.classList.add('loaded')
  }

  if (!works.length) return <p className="empty">Work coming soon.</p>

  return (
    <>
      <div className={`loader${coverPage ? ' cover' : ''}${ready ? ' done' : ''}`} role="status" aria-label="Loading artwork" aria-hidden={ready}>
        <span />
      </div>
      <ul className={ready ? 'gallery' : 'gallery loading'} ref={list}>
        {works.map((w, i) => (
          <li key={w.src}>
            <button
              onClick={() => setOpen(i)}
              aria-label={`View artwork ${i + 1}${w.year ? `, ${w.year}` : ''}`}
            >
              <img
                src={w.src}
                width={w.width}
                height={w.height}
                alt="Artwork by Liza Trundle"
                className={seen.has(w.src) ? 'loaded' : undefined}
                loading={seen.has(w.src) ? 'eager' : 'lazy'}
                decoding={seen.has(w.src) ? 'sync' : 'auto'}
                onLoad={(e) => show(e, w.src)}
                onError={(e) => show(e, w.src)}
              />
              {w.year && <span className="year">{w.year}</span>}
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="lightbox"
        tabIndex={-1}
        onClose={() => setOpen(null)}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
      >
        {open !== null && (
          <>
            <div className="lightbox-top">
              <span>{works[open].year}</span>
              <button onClick={() => dialog.current.close()} aria-label="Close">
                <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 2 14 14M14 2 2 14" /></svg>
              </button>
            </div>
            <img src={works[open].src} alt="Artwork by Liza Trundle" />
          </>
        )}
      </dialog>
    </>
  )
}
