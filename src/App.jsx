import { useEffect, useState } from 'react'
import { artworks, blend, categories } from './art.js'
import Gallery from './Gallery.jsx'
import Contact from './Contact.jsx'

const filters = [{ id: 'all', label: 'All' }, ...categories]
const pages = [...filters.map((f) => f.id), 'about']

const readHash = () => {
  const id = window.location.hash.slice(2)
  return pages.includes(id) ? id : 'all'
}

export default function App() {
  const [page, setPage] = useState(readHash)

  useEffect(() => {
    const onChange = () => {
      setPage(readHash())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  const inCategory = (id) => artworks.filter((a) => a.category === id)
  const works = page === 'all' ? blend(inCategory('paintings'), inCategory('drawings')) : inCategory(page)

  return (
    <div className="site">
      <div className="topbar">
        <header>
          <a className="wordmark" href="#/all">Liza Trundle</a>
          <nav>
            <a href="#/all" aria-current={page !== 'about' ? 'page' : undefined}>Artwork</a>
            <a href="#/about" aria-current={page === 'about' ? 'page' : undefined}>About</a>
          </nav>
        </header>
        {page !== 'about' && (
          <div className="filters" role="group" aria-label="Filter artwork">
            {filters.map((f) => (
              <button key={f.id} aria-pressed={page === f.id} onClick={() => (window.location.hash = `/${f.id}`)}>
                {f.label}
              </button>
            ))}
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
