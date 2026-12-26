import { useEffect, useLayoutEffect, useRef, useState } from 'react'

export default function Gallery({ works }) {
  const [open, setOpen] = useState(null)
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

  const show = (e) => e.currentTarget.classList.add('loaded')

  if (!works.length) return <p className="empty">Work coming soon.</p>

  return (
    <>
      <ul className="gallery" ref={list}>
        {works.map((w, i) => (
          <li key={w.src}>
            <button onClick={() => setOpen(i)} aria-label={`View artwork ${i + 1}${w.year ? `, ${w.year}` : ''}`}>
              <img
                src={w.src}
                width={w.width}
                height={w.height}
                alt="Artwork by Liza Trundle"
                loading="lazy"
                onLoad={show}
                onError={show}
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
