import { useEffect, useRef, useState } from 'react'

export default function SortMenu({ options, selected, onSelect }) {
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  const trigger = useRef(null)
  const items = useRef([])

  useEffect(() => {
    if (!open) return
    items.current[selected]?.focus({ preventScroll: true })
    const onPointerDown = (e) => {
      if (!root.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [open])

  const close = () => {
    setOpen(false)
    trigger.current.focus({ preventScroll: true })
  }

  const onKeyDown = (e) => {
    if (!open) return
    const move = { ArrowDown: 1, ArrowUp: -1 }[e.key]
    if (move) {
      e.preventDefault()
      const now = items.current.indexOf(document.activeElement)
      items.current[(now + move + options.length) % options.length].focus()
    }
    if (e.key === 'Escape') close()
    if (e.key === 'Tab') setOpen(false)
  }

  return (
    <div className="sort" ref={root} onKeyDown={onKeyDown}>
      <button ref={trigger} className="sort-trigger" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        Sort: <span>{options[selected]}</span>
        <svg viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1 5 5 9 1" /></svg>
      </button>
      {open && (
        <div className="sort-menu" role="menu" aria-label="Sort artwork">
          {options.map((label, i) => (
            <button
              key={label}
              ref={(el) => { items.current[i] = el }}
              role="menuitemradio"
              aria-checked={i === selected}
              onClick={() => {
                onSelect(i)
                close()
              }}
            >
              {label}
              <svg viewBox="0 0 12 10" aria-hidden="true"><path d="M1 5 4.5 8.5 11 1" /></svg>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
