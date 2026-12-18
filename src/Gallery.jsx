import { useEffect, useRef, useState } from 'react'

export default function Gallery({ works }) {
  const [open, setOpen] = useState(null)
  const dialog = useRef(null)
  const list = useRef(null)

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (const { target } of entries) {
        target.parentElement.style.setProperty('--span', Math.ceil(target.offsetHeight) + 12)
      }
    })
    list.current?.querySelectorAll('li > button').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [works.length])

  useEffect(() => {
    if (open !== null && !dialog.current.open) dialog.current.showModal()
  }, [open])

  const step = (n) => setOpen((i) => (i + n + works.length) % works.length)
  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }

  if (!works.length) return <p className="empty">Work coming soon.</p>

  return (
    <>
      <ul className="gallery" ref={list}>
        {works.map((w, i) => (
          <li key={w.src} style={w.size && { '--size': `${w.size * 100}%` }}>
            <button onClick={() => setOpen(i)} aria-label={`View artwork ${i + 1}`}>
              <img src={w.src} alt="Artwork by Liza Trundle" loading="lazy" />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="lightbox"
        onClose={() => setOpen(null)}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
      >
        {open !== null && (
          <>
            <img src={works[open].src} alt="Artwork by Liza Trundle" />
            <div className="controls">
              <button onClick={() => step(-1)} aria-label="Previous">←</button>
              <button onClick={() => step(1)} aria-label="Next">→</button>
              <button onClick={() => dialog.current.close()}>Close</button>
            </div>
          </>
        )}
      </dialog>
    </>
  )
}
