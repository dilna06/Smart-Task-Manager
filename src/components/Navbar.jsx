import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Navbar.css'

export default function Navbar() {
  const navigate = useNavigate()
  const [token, setToken] = useState(() => localStorage.getItem('token'))

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setToken(null)
    navigate('/')
  }

  return (
    <nav className="nb-nav">
      <div className="nb-inner">
        <Link to="/" className="nb-logo">
          <div className="nb-logo-icon">
            <span>V</span>
          </div>
          <span className="nb-logo-text">Voidboard</span>
        </Link>

        <div className="nb-links">
          <Link to="/">Features</Link>
          <Link to="/">About</Link>
          {token && <Link to="/profile">Profile</Link>}
        </div>

        <div className="nb-actions">
          {token ? (
            <>
              <Link to="/dashboard" className="btn-outline" style={{padding:'8px 20px', fontSize:'13px'}}>Dashboard</Link>
              <button className="btn-primary" style={{padding:'8px 20px', fontSize:'13px'}} onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="nb-signin">Sign In</Link>
              <Link to="/register" className="btn-primary" style={{padding:'9px 22px', fontSize:'13px'}}>Get Started</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}