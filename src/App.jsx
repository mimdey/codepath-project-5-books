import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [showList, setShowList] = useState([])
  const [searchInput, setSearchInput] = useState('')
  const [genreFilter, setGenreFilter] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchShows = async () => {
      try {
        const response = await fetch('https://api.tvmaze.com/shows?page=1')
        const data = await response.json()
        setShowList(data.slice(0, 50))
      } catch (err) {
        console.error(err)
        setError('Failed to load TV shows.')
      } finally {
        setLoading(false)
      }
    }

    fetchShows()
  }, [])

  const filteredShows = showList.filter((show) => {
    const matchesSearch = show.name
      .toLowerCase()
      .includes(searchInput.toLowerCase())

    const matchesGenre =
      genreFilter === 'All' ||
      (show.genres && show.genres.includes(genreFilter))

    return matchesSearch && matchesGenre
  })

  const totalShows = filteredShows.length

  const averageRating =
    filteredShows.length > 0
      ? (
          filteredShows.reduce(
            (sum, show) => sum + (show.rating.average || 0),
            0
          ) / filteredShows.length
        ).toFixed(1)
      : 0

  const currentlyRunning = filteredShows.filter(
    (show) => show.status === 'Running'
  ).length

  return (
    <div className="app">
      <header className="header">
        <h1>TV Show Dashboard</h1>
        <p>Explore TV shows from a public API</p>
      </header>

      <section className="stats-section">
        <div className="stat-card">
          <h2>{totalShows}</h2>
          <p>Total Shows Shown</p>
        </div>

        <div className="stat-card">
          <h2>{averageRating}</h2>
          <p>Average Rating</p>
        </div>

        <div className="stat-card">
          <h2>{currentlyRunning}</h2>
          <p>Currently Running</p>
        </div>
      </section>

      <section className="controls">
        <input
          type="text"
          placeholder="Search by title..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />

        <select
          value={genreFilter}
          onChange={(e) => setGenreFilter(e.target.value)}
        >
          <option value="All">All Genres</option>
          <option value="Drama">Drama</option>
          <option value="Comedy">Comedy</option>
          <option value="Action">Action</option>
          <option value="Crime">Crime</option>
          <option value="Thriller">Thriller</option>
          <option value="Romance">Romance</option>
          <option value="Science-Fiction">Science-Fiction</option>
        </select>
      </section>

      <section className="table-section">
        <div className="row table-header">
          <div>Title</div>
          <div>Genre</div>
          <div>Rating</div>
        </div>

        {loading ? (
          <p className="no-results">Loading shows...</p>
        ) : error ? (
          <p className="no-results">{error}</p>
        ) : filteredShows.length > 0 ? (
          filteredShows.map((show) => (
            <div className="row data-row" key={show.id}>
              <div>{show.name}</div>
              <div>{show.genres.length > 0 ? show.genres.join(', ') : 'N/A'}</div>
              <div>{show.rating.average || 'N/A'}</div>
            </div>
          ))
        ) : (
          <p className="no-results">No shows found.</p>
        )}
      </section>
    </div>
  )
}

export default App