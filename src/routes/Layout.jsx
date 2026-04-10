import { Outlet, Link } from 'react-router'
import SideNav from '../Components/SideNav'

function Layout() {
  return (
    <div className="layout">
      <SideNav />
      <div className="main-content">
        <nav className="top-nav">
          <Link className="home-button" to="/">
            Home
          </Link>
        </nav>
        <Outlet />
      </div>
    </div>
  )
}

export default Layout