import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { loginUser } from '../api/tasks'
import './Auth.css'

export default function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true)
    try {
      const res = await loginUser(form)
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('user', JSON.stringify(res.data.user))
      navigate('/')
    } catch (err) { setError(err.response?.data?.message || 'Login failed.') }
    finally { setLoading(false) }
  }

  return (
    <div className="vb-auth">
      <div className="vb-auth-left">
        <Link to="/" className="vb-auth-logo">
          <div className="vb-auth-logo-icon">V</div>
          <span className="vb-auth-logo-text">Voidboard</span>
        </Link>
        <div className="vb-auth-left-content">
          <div className="vb-auth-cards">
            <div className="vb-auth-card active-card">
              <div className="ac-dot ac-dot-pink"></div>
              <div className="ac-text">
                <div className="ac-title">Launch campaign assets</div>
                <div className="ac-sub">Due today · In Progress</div>
              </div>
              <span className="ac-badge ac-high">HIGH</span>
            </div>
            <div className="vb-auth-card">
              <div className="ac-dot ac-dot-purple"></div>
              <div className="ac-text">
                <div className="ac-title">Review API documentation</div>
                <div className="ac-sub">Due Nov 14 · To-Do</div>
              </div>
              <span className="ac-badge ac-med">MED</span>
            </div>
            <div className="vb-auth-card">
              <div className="ac-dot ac-dot-gray"></div>
              <div className="ac-text">
                <div className="ac-title">Database migration</div>
                <div className="ac-sub">Completed · Nov 10</div>
              </div>
              <span className="ac-badge ac-done">DONE</span>
            </div>
          </div>
          <h2>Your board is<br /><span className="vb-auth-gradient">waiting for you.</span></h2>
          <p>Sign back in and pick up exactly where you left off.</p>
        </div>
      </div>
      <div className="vb-auth-right">
        <div className="vb-auth-form-wrap">
          <h1>Welcome back 👋</h1>
          <p className="vb-auth-sub">Sign in to continue to your board</p>
          {error && <div className="vb-auth-error">⚠ {error}</div>}
          <form onSubmit={handleSubmit} className="vb-auth-form">
            <div className="vb-form-group">
              <label>Email</label>
              <input type="email" name="email" placeholder="you@domain.com" value={form.email}
                onChange={e => setForm({...form, email: e.target.value})} required />
            </div>
            <div className="vb-form-group">
              <label>Password</label>
              <input type="password" name="password" placeholder="••••••••" value={form.password}
                onChange={e => setForm({...form, password: e.target.value})} required />
            </div>
            <button type="submit" className="vb-auth-submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In →'}
            </button>
          </form>
          <p className="vb-auth-switch">No account? <Link to="/register">Create one free →</Link></p>
        </div>
      </div>
    </div>
  )
}