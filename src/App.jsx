import { useEffect, useState } from 'react'
import './App.css'
import Dashboard from './Components/Dashboard'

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

  if (loading) {
    return <p className="detail-message">Loading shows...</p>
  }

  if (error) {
    return <p className="detail-message">{error}</p>
  }

  return (
    <Dashboard
      filteredShows={filteredShows}
      searchInput={searchInput}
      setSearchInput={setSearchInput}
      genreFilter={genreFilter}
      setGenreFilter={setGenreFilter}
      totalShows={totalShows}
      averageRating={averageRating}
      currentlyRunning={currentlyRunning}
    />
  )
}

export default App