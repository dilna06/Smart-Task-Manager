import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { registerUser } from '../api/tasks'
import './Auth.css'

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault(); setLoading(true)
    try { await registerUser(form); navigate('/login') }
    catch (err) { setError(err.response?.data?.message || 'Registration failed.') }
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
          <div className="vb-auth-stats">
            <div className="vb-auth-stat"><div className="vb-auth-stat-num pink-text">62%</div><div className="vb-auth-stat-label">More productive</div></div>
            <div className="vb-auth-stat"><div className="vb-auth-stat-num purple-text">48%</div><div className="vb-auth-stat-label">Fewer missed tasks</div></div>
            <div className="vb-auth-stat"><div className="vb-auth-stat-num green-text">80%</div><div className="vb-auth-stat-label">On-time delivery</div></div>
            <div className="vb-auth-stat"><div className="vb-auth-stat-num blue-text">∞</div><div className="vb-auth-stat-label">Free forever</div></div>
          </div>
          <h2>Join and start<br /><span className="vb-auth-gradient">getting things done.</span></h2>
          <p>Free forever. No credit card. Just a better way to work.</p>
        </div>
      </div>
      <div className="vb-auth-right">
        <div className="vb-auth-form-wrap">
          <h1>Create account ✨</h1>
          <p className="vb-auth-sub">Free forever · No card required</p>
          {error && <div className="vb-auth-error">⚠ {error}</div>}
          <form onSubmit={handleSubmit} className="vb-auth-form">
            <div className="vb-form-group">
              <label>Full Name</label>
              <input type="text" name="name" placeholder="Your name" value={form.name}
                onChange={e => setForm({...form, name: e.target.value})} required />
            </div>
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
              {loading ? 'Creating account...' : 'Create Account →'}
            </button>
          </form>
          <p className="vb-auth-switch">Already have an account? <Link to="/login">Sign in →</Link></p>
        </div>
      </div>
    </div>
  )
}