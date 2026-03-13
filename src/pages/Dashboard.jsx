import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { fetchTasks, createTask, updateTask, deleteTask } from '../api/tasks'
import './Dashboard.css'

const PRIORITIES = ['Low', 'Medium', 'High']
const STATUSES = ['To-do', 'In Progress', 'Completed']

const PRIORITY_CONFIG = {
  High:   { color: 'var(--pink)',   dim: 'var(--pink-dim)',   border: 'rgba(255,77,141,0.3)',   glow: 'var(--pink-glow)',   label: 'HIGH' },
  Medium: { color: 'var(--purple)', dim: 'var(--purple-dim)', border: 'rgba(155,92,255,0.3)',   glow: 'var(--purple-glow)', label: 'MED' },
  Low:    { color: 'var(--green)',  dim: 'var(--green-dim)',  border: 'rgba(0,229,160,0.25)',   glow: 'var(--green-glow)',  label: 'LOW' },
}

const COL_CONFIG = {
  'To-do':       { label: 'TO-DO',       color: 'var(--blue)',   dim: 'var(--blue-dim)',   border: 'rgba(77,158,255,0.3)',  next: 'In Progress', nextLabel: 'Start →' },
  'In Progress': { label: 'IN PROGRESS', color: 'var(--purple)', dim: 'var(--purple-dim)', border: 'rgba(155,92,255,0.3)', next: 'Completed',   nextLabel: 'Complete ✓' },
  'Completed':   { label: 'DONE',        color: 'var(--green)',  dim: 'var(--green-dim)',  border: 'rgba(0,229,160,0.25)', next: 'To-do',       nextLabel: '↩ Reopen' },
}

export default function Dashboard() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editTask, setEditTask] = useState(null)
  const [search, setSearch] = useState('')
  const [form, setForm] = useState({ title: '', description: '', priority: 'Medium', status: 'To-do', dueDate: '' })

  useEffect(() => { loadTasks() }, [])

  const loadTasks = async () => {
    try { const res = await fetchTasks(); setTasks(res.data) }
    catch { navigate('/login') }
    finally { setLoading(false) }
  }

  const handleLogout = () => { localStorage.removeItem('token'); localStorage.removeItem('user'); navigate('/') }

  const openCreate = (status = 'To-do') => { setEditTask(null); setForm({ title:'', description:'', priority:'Medium', status, dueDate:'' }); setShowModal(true) }

  const openEdit = (task) => {
    setEditTask(task)
    setForm({ title:task.title||'', description:task.description||'', priority:task.priority||'Medium', status:task.status||'To-do', dueDate:task.dueDate?task.dueDate.slice(0,10):'' })
    setShowModal(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (editTask) { const res = await updateTask(editTask._id, form); setTasks(tasks.map(t => t._id===editTask._id ? res.data : t)) }
    else { const res = await createTask(form); setTasks([...tasks, res.data]) }
    setShowModal(false)
  }

  const handleDelete = async (id) => { if (!confirm('Delete?')) return; await deleteTask(id); setTasks(tasks.filter(t => t._id!==id)) }
  const moveTask = async (task, status) => { const res = await updateTask(task._id, { status }); setTasks(tasks.map(t => t._id===task._id ? res.data : t)) }

  const filtered = tasks.filter(t => !search || t.title?.toLowerCase().includes(search.toLowerCase()))
  const cols = { 'To-do': filtered.filter(t=>t.status==='To-do'), 'In Progress': filtered.filter(t=>t.status==='In Progress'), 'Completed': filtered.filter(t=>t.status==='Completed') }
  const total = tasks.length
  const completed = tasks.filter(t=>t.status==='Completed').length
  const rate = total > 0 ? Math.round((completed/total)*100) : 0

  return (
    <div className="db">
      {/* Sidebar */}
      <aside className="db-sidebar">
        <div className="db-logo">
          <div className="nb-logo-icon">V</div>
          <span style={{fontWeight:700, fontSize:'16px'}}>Voidboard</span>
        </div>

        <div className="db-stats glass-card">
          {[
            {label:'Total', val:total, color:'var(--blue)'},
            {label:'Done', val:completed, color:'var(--green)'},
            {label:'Rate', val:`${rate}%`, color:'var(--pink)'},
          ].map(s => (
            <div key={s.label} className="db-mini-stat">
              <span className="db-mini-label">{s.label}</span>
              <span className="db-mini-val" style={{color:s.color, textShadow:`0 0 10px ${s.color}`}}>{s.val}</span>
            </div>
          ))}
        </div>

        <div className="db-rate">
          <div className="db-rate-top">
            <span style={{fontSize:'11px', color:'var(--gray)', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.5px'}}>Progress</span>
            <span style={{fontSize:'12px', fontWeight:700, color:'var(--purple)'}}>{rate}%</span>
          </div>
          <div className="db-rate-track">
            <div className="db-rate-fill" style={{width:`${rate}%`}}></div>
          </div>
        </div>

        <nav className="db-nav">
          <div className="db-nav-item db-nav-active">
            <span style={{color:'var(--purple)'}}>⬡</span> Board
          </div>
          <Link to="/profile" className="db-nav-item">
            <span style={{color:'var(--blue)'}}>◉</span> Profile
          </Link>
          <Link to="/" className="db-nav-item">
            <span style={{color:'var(--gray)'}}>◁</span> Home
          </Link>
        </nav>

        <div className="db-user">
          <div className="db-avatar">{user.name?.[0]?.toUpperCase()||'U'}</div>
          <div className="db-user-info">
            <div className="db-user-name">{user.name||'User'}</div>
            <div className="db-user-email">{user.email||''}</div>
          </div>
          <button className="db-logout" onClick={handleLogout} title="Logout">⏻</button>
        </div>
      </aside>

      {/* Main */}
      <main className="db-main">
        <div className="db-topbar">
          <div>
            <p style={{fontSize:'12px', color:'var(--gray)', fontWeight:600, textTransform:'uppercase', letterSpacing:'1px', marginBottom:'4px'}}>Dashboard</p>
            <h1 className="db-greeting">Good day, <span style={{background:'linear-gradient(135deg, var(--pink), var(--purple))', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent'}}>{user.name?.split(' ')[0]||'there'}</span> ✦</h1>
          </div>
          <div className="db-topbar-right">
            <div className="db-search glass-card">
              <span style={{color:'var(--gray)', fontSize:'16px'}}>⌕</span>
              <input placeholder="Search tasks..." value={search} onChange={e=>setSearch(e.target.value)} />
            </div>
            <button className="btn-primary" onClick={()=>openCreate()}>+ New Task</button>
          </div>
        </div>

        {loading ? (
          <div className="db-loading">Loading your board...</div>
        ) : (
          <div className="db-kanban">
            {STATUSES.map(status => {
              const conf = COL_CONFIG[status]
              const colTasks = cols[status]
              return (
                <div key={status} className="db-col">
                  <div className="db-col-header">
                    <div className="db-col-title">
                      <div className="db-col-dot" style={{background:conf.color, boxShadow:`0 0 8px ${conf.color}`}}></div>
                      <span style={{fontSize:'11px', fontWeight:700, letterSpacing:'1.5px', color:conf.color}}>{conf.label}</span>
                      <span className="db-col-count" style={{color:conf.color, background:conf.dim, borderColor:conf.border}}>{colTasks.length}</span>
                    </div>
                    <button className="db-col-add" onClick={()=>openCreate(status)}>+</button>
                  </div>

                  <div className="db-cards">
                    {colTasks.length === 0 ? (
                      <div className="db-empty">No tasks here yet</div>
                    ) : colTasks.map(task => {
                      const pc = PRIORITY_CONFIG[task.priority]
                      return (
                        <div key={task._id} className="db-task-card glass-card"
                          style={{'--tc-border': pc.border, '--tc-glow': `rgba(${task.priority==='High'?'255,77,141':task.priority==='Medium'?'155,92,255':'0,229,160'},0.06)`}}>
                          <div className="db-task-top">
                            <span className="db-task-priority" style={{background:pc.dim, color:pc.color, border:`1px solid ${pc.border}`}}>
                              {pc.label}
                            </span>
                            <div className="db-task-actions">
                              <button onClick={()=>openEdit(task)} className="db-icon-btn">✎</button>
                              <button onClick={()=>handleDelete(task._id)} className="db-icon-btn db-del">✕</button>
                            </div>
                          </div>

                          <h3 className="db-task-title" style={{textDecoration:status==='Completed'?'line-through':'none', opacity:status==='Completed'?0.45:1}}>
                            {task.title}
                          </h3>

                          {task.description && <p className="db-task-desc">{task.description}</p>}

                          {task.dueDate && (
                            <div className="db-task-due">
                              ◷ {new Date(task.dueDate).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}
                            </div>
                          )}

                          <button className="db-move-btn" style={{'--mb-c':conf.color,'--mb-dim':conf.dim,'--mb-b':conf.border}}
                            onClick={()=>moveTask(task, conf.next)}>
                            {conf.nextLabel}
                          </button>
                        </div>
                      )
                    })}
                  </div>

                  <button className="db-col-bottom" style={{'--cb-c':conf.color}} onClick={()=>openCreate(status)}>
                    + Add task
                  </button>
                </div>
              )
            })}
          </div>
        )}
      </main>

      {/* Modal */}
      {showModal && (
        <div className="db-overlay" onClick={()=>setShowModal(false)}>
          <div className="db-modal glass-card" onClick={e=>e.stopPropagation()}>
            <div className="db-modal-header">
              <div>
                <p style={{fontSize:'11px',color:'var(--gray)',fontWeight:600,textTransform:'uppercase',letterSpacing:'1px',marginBottom:'4px'}}>
                  {editTask?'Edit Task':'New Task'}
                </p>
                <h2>{editTask?'Update task':'What needs doing?'}</h2>
              </div>
              <button className="db-modal-close" onClick={()=>setShowModal(false)}>✕</button>
            </div>

            <form onSubmit={handleSubmit} className="db-modal-form">
              {[
                {name:'title', label:'Title', type:'text', placeholder:"What needs to be done?", required:true},
              ].map(f => (
                <div key={f.name} className="vb-form-group">
                  <label>{f.label}</label>
                  <input {...f} value={form[f.name]} onChange={e=>setForm({...form,[f.name]:e.target.value})}
                    style={{background:'var(--bg-3)',border:'1px solid var(--border)',borderRadius:'10px',padding:'13px 16px',color:'var(--white)',fontSize:'14px',outline:'none',width:'100%',fontFamily:'Space Grotesk,sans-serif',transition:'border-color 0.2s'}}
                    onFocus={e=>e.target.style.borderColor='rgba(155,92,255,0.4)'}
                    onBlur={e=>e.target.style.borderColor='var(--border)'}
                  />
                </div>
              ))}

              <div className="vb-form-group">
                <label>Description</label>
                <textarea value={form.description} onChange={e=>setForm({...form,description:e.target.value})}
                  placeholder="Add details..." rows={3}
                  style={{background:'var(--bg-3)',border:'1px solid var(--border)',borderRadius:'10px',padding:'13px 16px',color:'var(--white)',fontSize:'14px',outline:'none',width:'100%',fontFamily:'Space Grotesk,sans-serif',resize:'vertical',transition:'border-color 0.2s'}}
                  onFocus={e=>e.target.style.borderColor='rgba(155,92,255,0.4)'}
                  onBlur={e=>e.target.style.borderColor='var(--border)'}
                />
              </div>

              <div className="db-modal-row">
                <div className="vb-form-group">
                  <label>Priority</label>
                  <select value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})}
                    style={{background:'var(--bg-3)',border:'1px solid var(--border)',borderRadius:'10px',padding:'13px 16px',color:'var(--white)',fontSize:'14px',outline:'none',width:'100%',fontFamily:'Space Grotesk,sans-serif',cursor:'pointer'}}>
                    {PRIORITIES.map(p=><option key={p} style={{background:'var(--bg-2)'}}>{p}</option>)}
                  </select>
                </div>
                <div className="vb-form-group">
                  <label>Status</label>
                  <select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}
                    style={{background:'var(--bg-3)',border:'1px solid var(--border)',borderRadius:'10px',padding:'13px 16px',color:'var(--white)',fontSize:'14px',outline:'none',width:'100%',fontFamily:'Space Grotesk,sans-serif',cursor:'pointer'}}>
                    {STATUSES.map(s=><option key={s} style={{background:'var(--bg-2)'}}>{s}</option>)}
                  </select>
                </div>
              </div>

              <div className="vb-form-group">
                <label>Due Date</label>
                <input type="date" value={form.dueDate} onChange={e=>setForm({...form,dueDate:e.target.value})}
                  style={{background:'var(--bg-3)',border:'1px solid var(--border)',borderRadius:'10px',padding:'13px 16px',color:'var(--white)',fontSize:'14px',outline:'none',width:'100%',fontFamily:'Space Grotesk,sans-serif',colorScheme:'dark'}}
                />
              </div>

              <div className="db-modal-actions">
                <button type="button" className="btn-ghost" onClick={()=>setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn-primary" style={{padding:'13px 32px'}}>
                  {editTask?'Save Changes':'Create Task'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}