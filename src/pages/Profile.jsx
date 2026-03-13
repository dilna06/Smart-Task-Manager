import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { fetchTasks } from '../api/tasks'
import './Profile.css'

export default function Profile() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('All')

  useEffect(() => {
    if (!localStorage.getItem('token')) { navigate('/login'); return }
    fetchTasks().then(r => setTasks(r.data)).catch(() => navigate('/login')).finally(() => setLoading(false))
  }, [])

  const handleLogout = () => { localStorage.removeItem('token'); localStorage.removeItem('user'); navigate('/') }

  const total = tasks.length
  const completed = tasks.filter(t => t.status === 'Completed').length
  const inProgress = tasks.filter(t => t.status === 'In Progress').length
  const todo = tasks.filter(t => t.status === 'To-do').length
  const rate = total > 0 ? Math.round((completed / total) * 100) : 0

  const filtered = (activeTab === 'All' ? tasks : tasks.filter(t => t.status === activeTab))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))

  const joinDate = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-US', { month:'long', day:'numeric', year:'numeric' })
    : 'Unknown'

  const PC = { High: {color:'var(--pink)', dim:'var(--pink-dim)', border:'rgba(255,77,141,0.25)', label:'HIGH'}, Medium: {color:'var(--purple)', dim:'var(--purple-dim)', border:'rgba(155,92,255,0.25)', label:'MED'}, Low: {color:'var(--green)', dim:'var(--green-dim)', border:'rgba(0,229,160,0.2)', label:'LOW'} }
  const SC = { 'To-do': {color:'var(--blue)', dim:'var(--blue-dim)', border:'rgba(77,158,255,0.25)'}, 'In Progress': {color:'var(--purple)', dim:'var(--purple-dim)', border:'rgba(155,92,255,0.25)'}, 'Completed': {color:'var(--green)', dim:'var(--green-dim)', border:'rgba(0,229,160,0.2)'} }

  return (
    <div className="pf">
      <nav className="pf-nav">
        <Link to="/" className="pf-logo">
          <div className="nb-logo-icon" style={{width:'28px',height:'28px',fontSize:'12px'}}>V</div>
          <span style={{fontWeight:700, fontSize:'16px'}}>Voidboard</span>
        </Link>
        <div className="pf-nav-links">
          <Link to="/">Home</Link>
          <Link to="/dashboard">Dashboard</Link>
        </div>
        <button className="btn-outline" style={{padding:'8px 20px',fontSize:'13px'}} onClick={handleLogout}>Logout</button>
      </nav>

      <div className="pf-inner">
        <aside className="pf-sidebar">
          <div className="pf-card glass-card">
            <div className="pf-avatar">
              <span>{user.name?.[0]?.toUpperCase()||'U'}</span>
            </div>
            <h2 className="pf-name">{user.name||'User'}</h2>
            <p className="pf-email">{user.email||''}</p>
            <div className="tag tag-purple" style={{marginBottom:'24px'}}>✦ Active Member</div>

            <div className="pf-meta">
              {[
                {key:'Member since', val:joinDate},
                {key:'Total tasks', val:total, color:'var(--blue)'},
                {key:'Completion', val:`${rate}%`, color:'var(--pink)'},
              ].map(m => (
                <div key={m.key} className="pf-meta-row">
                  <span className="pf-meta-key">{m.key}</span>
                  <span className="pf-meta-val" style={m.color?{color:m.color}:{}}>{m.val}</span>
                </div>
              ))}
            </div>

            <div className="pf-rate">
              <div style={{display:'flex',justifyContent:'space-between',marginBottom:'8px'}}>
                <span style={{fontSize:'11px',color:'var(--gray)',fontWeight:600,textTransform:'uppercase',letterSpacing:'0.5px'}}>Progress</span>
                <span style={{fontSize:'12px',fontWeight:700,color:'var(--purple)'}}>{rate}%</span>
              </div>
              <div className="pf-rate-track">
                <div className="pf-rate-fill" style={{width:`${rate}%`}}></div>
              </div>
            </div>

            <Link to="/dashboard" className="btn-primary" style={{display:'block',textAlign:'center',marginTop:'20px',padding:'12px'}}>
              Open Board →
            </Link>
          </div>
        </aside>

        <div className="pf-main">
          {/* Stat cards */}
          <div className="pf-stats">
            {[
              {icon:'⬡', num:total, label:'Total Tasks', color:'var(--blue)', dim:'var(--blue-dim)', border:'rgba(77,158,255,0.2)'},
              {icon:'◉', num:completed, label:'Completed', color:'var(--green)', dim:'var(--green-dim)', border:'rgba(0,229,160,0.2)'},
              {icon:'◈', num:inProgress, label:'In Progress', color:'var(--purple)', dim:'var(--purple-dim)', border:'rgba(155,92,255,0.2)'},
              {icon:'◷', num:todo, label:'To-Do', color:'var(--pink)', dim:'var(--pink-dim)', border:'rgba(255,77,141,0.2)'},
            ].map((s,i) => (
              <div key={i} className="pf-stat glass-card" style={{borderColor:s.border, animationDelay:`${i*0.1}s`}}>
                <div className="pf-stat-icon" style={{background:s.dim, color:s.color, border:`1px solid ${s.border}`}}>{s.icon}</div>
                <div className="pf-stat-num" style={{color:s.color, textShadow:`0 0 16px ${s.color}`}}>{s.num}</div>
                <div className="pf-stat-label">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Breakdown */}
          <div className="pf-breakdown glass-card">
            <h3 className="pf-sec-h">Priority Breakdown</h3>
            {[
              {label:'High Priority', count:tasks.filter(t=>t.priority==='High').length, color:'var(--pink)', glow:'var(--pink-glow)'},
              {label:'Medium Priority', count:tasks.filter(t=>t.priority==='Medium').length, color:'var(--purple)', glow:'var(--purple-glow)'},
              {label:'Low Priority', count:tasks.filter(t=>t.priority==='Low').length, color:'var(--green)', glow:'var(--green-glow)'},
            ].map(p => (
              <div key={p.label} className="pf-bar-row">
                <span className="pf-bar-label">{p.label}</span>
                <div className="pf-bar-track">
                  <div className="pf-bar-fill" style={{width:total>0?`${(p.count/total)*100}%`:'0%', background:p.color, boxShadow:`0 0 8px ${p.glow}`}}></div>
                </div>
                <span className="pf-bar-count" style={{color:p.color}}>{p.count}</span>
              </div>
            ))}
          </div>

          {/* History */}
          <div className="pf-history glass-card">
            <div className="pf-history-header">
              <h3 className="pf-sec-h">Task History</h3>
              <div className="pf-tabs">
                {['All','To-do','In Progress','Completed'].map(tab => (
                  <button key={tab} className={`pf-tab ${activeTab===tab?'pf-tab-active':''}`} onClick={()=>setActiveTab(tab)}>{tab}</button>
                ))}
              </div>
            </div>

            {loading ? (
              <div className="pf-empty">Loading tasks...</div>
            ) : filtered.length === 0 ? (
              <div className="pf-empty">No tasks in this category</div>
            ) : (
              <div className="pf-list">
                {filtered.map(task => {
                  const pc = PC[task.priority] || PC.Medium
                  const sc = SC[task.status] || SC['To-do']
                  return (
                    <div key={task._id} className="pf-item">
                      <div className="pf-item-dot" style={{background:pc.color, boxShadow:`0 0 6px ${pc.color}`}}></div>
                      <div className="pf-item-content">
                        <div className="pf-item-title" style={{textDecoration:task.status==='Completed'?'line-through':'none', opacity:task.status==='Completed'?0.4:1}}>
                          {task.title}
                        </div>
                        {task.description && <div className="pf-item-desc">{task.description}</div>}
                        <div className="pf-item-meta">
                          <span className="pf-p-tag" style={{background:pc.dim, color:pc.color, border:`1px solid ${pc.border}`}}>{pc.label}</span>
                          {task.dueDate && <span style={{fontSize:'11px',color:'var(--gray)',fontWeight:500}}>◷ {new Date(task.dueDate).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}</span>}
                          <span style={{fontSize:'11px',color:'var(--gray)',fontWeight:500}}>Created {new Date(task.createdAt).toLocaleDateString('en-US',{month:'short',day:'numeric'})}</span>
                        </div>
                      </div>
                      <span className="pf-s-tag" style={{background:sc.dim, color:sc.color, border:`1px solid ${sc.border}`}}>{task.status}</span>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}