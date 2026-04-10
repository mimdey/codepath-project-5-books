import { useEffect, useState } from 'react'
import { useParams } from 'react-router'

function ShowDetail() {
  const { id } = useParams()
  const [show, setShow] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchShowDetail = async () => {
      try {
        const response = await fetch(`https://api.tvmaze.com/shows/${id}`)
        const data = await response.json()
        setShow(data)
      } catch (err) {
        console.error(err)
        setError('Failed to load show details.')
      } finally {
        setLoading(false)
      }
    }

    fetchShowDetail()
  }, [id])

  if (loading) {
    return <p className="detail-message">Loading show details...</p>
  }

  if (error) {
    return <p className="detail-message">{error}</p>
  }

  if (!show) {
    return <p className="detail-message">No show found.</p>
  }

  return (
    <div className="detail-page">
      <h1>{show.name}</h1>

      {show.image && (
        <img
          className="detail-image"
          src={show.image.original || show.image.medium}
          alt={show.name}
        />
      )}

      <div className="detail-grid">
        <div className="detail-card">
          <h3>Genres</h3>
          <p>{show.genres && show.genres.length > 0 ? show.genres.join(', ') : 'N/A'}</p>
        </div>

        <div className="detail-card">
          <h3>Status</h3>
          <p>{show.status || 'N/A'}</p>
        </div>

        <div className="detail-card">
          <h3>Premiered</h3>
          <p>{show.premiered || 'N/A'}</p>
        </div>

        <div className="detail-card">
          <h3>Rating</h3>
          <p>{show.rating?.average || 'N/A'}</p>
        </div>

        <div className="detail-card">
          <h3>Language</h3>
          <p>{show.language || 'N/A'}</p>
        </div>

        <div className="detail-card">
          <h3>Runtime</h3>
          <p>{show.runtime ? `${show.runtime} mins` : 'N/A'}</p>
        </div>
      </div>

      <div className="summary-box">
        <h2>Summary</h2>
        <div
          dangerouslySetInnerHTML={{
            __html: show.summary || 'No summary available.'
          }}
        />
      </div>

      {show.officialSite && (
        <a
          className="official-link"
          href={show.officialSite}
          target="_blank"
          rel="noreferrer"
        >
          Visit Official Site
        </a>
      )}
    </div>
  )
}

export default ShowDetail