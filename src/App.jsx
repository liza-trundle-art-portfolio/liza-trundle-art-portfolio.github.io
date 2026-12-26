import { useEffect, useState } from 'react'
import { artworks, blend, categories } from './art.js'
import Gallery from './Gallery.jsx'
import Contact from './Contact.jsx'
import SortMenu from './SortMenu.jsx'

const filters = [{ id: 'all', label: 'All' }, ...categories]
const sorts = [
  { label: 'Featured' },
  { label: 'Newest', compare: (a, b) => (b.year ?? 0) - (a.year ?? 0) },
  { label: 'Oldest', compare: (a, b) => (a.year ?? Infinity) - (b.year ?? Infinity) || 0 },
]
const pages = [...filters.map((f) => f.id), 'about']

const readHash = () => {
  const id = window.location.hash.slice(2)
  return pages.includes(id) ? id : 'all'
}

export default function App() {
  const [page, setPage] = useState(readHash)
  const [sortIndex, setSortIndex] = useState(0)
  const sort = sorts[sortIndex]

  useEffect(() => {
    const onChange = () => {
      setPage(readHash())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  const inCategory = (id) => artworks.filter((a) => a.category === id)
  const featured = page === 'all' ? blend(inCategory('paintings'), inCategory('drawings')) : inCategory(page)
  const works = sort.compare ? [...featured].sort(sort.compare) : featured

  const changeSort = (i) => {
    setSortIndex(i)
    window.scrollTo(0, 0)
  }

  return (
    <div className="site">
      <div className="topbar">
        <header>
          <span className="wordmark">Liza Trundle Art</span>
          <nav>
            <a href="#/all" aria-current={page !== 'about' ? 'page' : undefined}>Artwork</a>
            <a href="#/about" aria-current={page === 'about' ? 'page' : undefined}>About</a>
          </nav>
        </header>
        {page !== 'about' && (
          <div className="toolbar">
            <SortMenu options={sorts.map((s) => s.label)} selected={sortIndex} onSelect={changeSort} />
            <div className="filters" role="group" aria-label="Filter artwork">
              {filters.map((f) => (
                <button key={f.id} aria-pressed={page === f.id} onClick={() => (window.location.hash = `/${f.id}`)}>
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <main>
        {page === 'about' ? (
          <Contact />
        ) : (
          <Gallery key={page} works={works} />
        )}
      </main>

      <footer>© {new Date().getFullYear()} Elizabeth Trundle</footer>
    </div>
  )
}
