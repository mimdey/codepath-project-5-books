import { Link } from 'react-router'

function NotFound() {
  return (
    <div className="not-found">
      <h1>Page Not Found</h1>
      <p>Sorry, that page does not exist.</p>
      <Link to="/">Go back home</Link>
    </div>
  )
}

export default NotFound