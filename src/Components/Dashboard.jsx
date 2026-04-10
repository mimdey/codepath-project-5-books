import { Link } from 'react-router'
import ShowCharts from './ShowCharts'

function Dashboard({
  filteredShows,
  searchInput,
  setSearchInput,
  genreFilter,
  setGenreFilter,
  totalShows,
  averageRating,
  currentlyRunning
}) {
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

      <ShowCharts shows={filteredShows} />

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

        {filteredShows.length > 0 ? (
          filteredShows.map((show) => (
            <Link className="show-link row data-row" to={`/show/${show.id}`} key={show.id}>
              <div>{show.name}</div>
              <div>{show.genres.length > 0 ? show.genres.join(', ') : 'N/A'}</div>
              <div>{show.rating.average || 'N/A'}</div>
            </Link>
          ))
        ) : (
          <p className="no-results">No shows found.</p>
        )}
      </section>
    </div>
  )
}

export default Dashboard