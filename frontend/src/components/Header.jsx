import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout, reset } from '../features/auth/authSlice'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)

  const onLogout = () => {
    dispatch(logout())
    dispatch(reset())
    navigate('/')
    setMenuOpen(false)
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <header>
      <div className="header-inner">
        <Link to="/" className="header-logo" onClick={closeMenu}>SkillShare</Link>

        <button
          className="hamburger"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          <span className={menuOpen ? 'bar bar--open' : 'bar'} />
          <span className={menuOpen ? 'bar bar--open' : 'bar'} />
          <span className={menuOpen ? 'bar bar--open' : 'bar'} />
        </button>

        <nav className={`header-nav${menuOpen ? ' nav-open' : ''}`}>
          <Link to="/listings" onClick={closeMenu}>Browse</Link>
          {user ? (
            <>
              <Link to="/dashboard" onClick={closeMenu}>Dashboard</Link>
              <Link to={`/profile/${user._id}`} className="nav-name" onClick={closeMenu}>{user.name}</Link>
              <button className="btn btn-secondary" onClick={onLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={closeMenu}>Login</Link>
              <Link to="/register" className="btn btn-primary" onClick={closeMenu}>Sign Up</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}

export default Header
