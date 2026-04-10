function SideNav() {
  return (
    <aside className="sidenav">
      <h2>TV Dashboard</h2>
      <p>
        Browse popular TV shows, explore ratings, and click any show for more
        details.
      </p>

      <div className="side-box">
        <h3>What to explore</h3>
        <ul>
          <li>Search by title</li>
          <li>Filter by genre</li>
          <li>Compare ratings</li>
          <li>Open a show detail page</li>
        </ul>
      </div>

      <div className="side-box">
        <h3>Interesting idea</h3>
        <p>
          Try filtering by genre and compare how ratings and show status change
          across the dashboard.
        </p>
      </div>
    </aside>
  )
}

export default SideNav