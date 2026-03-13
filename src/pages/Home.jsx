import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import './Home.css'

export default function Home() {
  return (
    <div className="hm">
      <Navbar />

      {/* Hero */}
      <section className="hm-hero">
        <div className="hm-orb hm-orb-blue"></div>
        <div className="hm-orb hm-orb-purple"></div>
        <div className="hm-orb hm-orb-pink"></div>

        <div className="hm-hero-inner">
          <div className="hm-hero-left">
            <div className="tag tag-purple" style={{marginBottom:'28px'}}>✦ Next-Gen Task Manager</div>
            <h1 className="hm-h1">
              Manage tasks<br />
              <span className="hm-gradient-text">beautifully.</span>
            </h1>
            <p className="hm-hero-p">
              A focused, glowing workspace for your tasks. Kanban board, smart priorities, and a design that keeps you in the zone.
            </p>
            <div className="hm-btns">
              <Link to="/register" className="btn-primary">Get Started Free →</Link>
              <Link to="/login" className="btn-outline">Sign In</Link>
            </div>
            <div className="hm-badges">
              <span className="hm-badge"><span className="dot dot-green"></span> Free forever</span>
              <span className="hm-badge"><span className="dot dot-blue"></span> No credit card</span>
              <span className="hm-badge"><span className="dot dot-pink"></span> Instant setup</span>
            </div>
          </div>

          <div className="hm-hero-right">
            {/* Glass mock dashboard */}
            <div className="hm-mock glass-card">
              <div className="hm-mock-top">
                <span style={{fontSize:'13px', fontWeight:600, color:'var(--gray-light)'}}>My Board</span>
                <span className="hm-mock-btn">+ New Task</span>
              </div>
              <div className="hm-mock-cols">
                {/* Todo col */}
                <div className="hm-mock-col">
                  <div className="hm-col-label" style={{color:'var(--gray-light)'}}>TO-DO <span className="col-badge">3</span></div>
                  <div className="hm-card" style={{borderColor:'rgba(77,158,255,0.3)', boxShadow:'0 0 16px rgba(77,158,255,0.08)'}}>
                    <span className="mc-p" style={{background:'var(--blue-dim)', color:'var(--blue)', border:'1px solid rgba(77,158,255,0.25)'}}>LOW</span>
                    <div className="mc-t">Update README file</div>
                    <div className="mc-d">Due Nov 18</div>
                  </div>
                  <div className="hm-card">
                    <span className="mc-p" style={{background:'var(--purple-dim)', color:'var(--purple)', border:'1px solid rgba(155,92,255,0.25)'}}>MED</span>
                    <div className="mc-t">Write unit tests</div>
                    <div className="mc-d">Due Nov 20</div>
                  </div>
                </div>
                {/* In progress col */}
                <div className="hm-mock-col">
                  <div className="hm-col-label" style={{color:'var(--purple)'}}>IN PROGRESS <span className="col-badge" style={{background:'var(--purple-dim)', color:'var(--purple)'}}>2</span></div>
                  <div className="hm-card hm-card-active" style={{borderColor:'rgba(255,77,141,0.35)', boxShadow:'0 0 20px rgba(255,77,141,0.12)'}}>
                    <span className="mc-p" style={{background:'var(--pink-dim)', color:'var(--pink)', border:'1px solid rgba(255,77,141,0.3)'}}>HIGH</span>
                    <div className="mc-t">Dashboard UI design</div>
                    <div className="mc-d">Due today</div>
                  </div>
                  <div className="hm-card" style={{borderColor:'rgba(155,92,255,0.25)'}}>
                    <span className="mc-p" style={{background:'var(--purple-dim)', color:'var(--purple)', border:'1px solid rgba(155,92,255,0.25)'}}>MED</span>
                    <div className="mc-t">API integration</div>
                    <div className="mc-d">Due Nov 15</div>
                  </div>
                </div>
                {/* Done col */}
                <div className="hm-mock-col">
                  <div className="hm-col-label" style={{color:'var(--green)'}}>DONE <span className="col-badge" style={{background:'var(--green-dim)', color:'var(--green)'}}>4</span></div>
                  <div className="hm-card" style={{opacity:0.45, borderColor:'rgba(0,229,160,0.2)'}}>
                    <span className="mc-p" style={{background:'var(--green-dim)', color:'var(--green)', border:'1px solid rgba(0,229,160,0.2)'}}>LOW</span>
                    <div className="mc-t" style={{textDecoration:'line-through'}}>Setup DB schema</div>
                    <div className="mc-d" style={{color:'var(--green)'}}>✓ Done</div>
                  </div>
                  <div className="hm-card" style={{opacity:0.45, borderColor:'rgba(0,229,160,0.2)'}}>
                    <span className="mc-p" style={{background:'var(--pink-dim)', color:'var(--pink)', border:'1px solid rgba(255,77,141,0.2)'}}>HIGH</span>
                    <div className="mc-t" style={{textDecoration:'line-through'}}>Auth system</div>
                    <div className="mc-d" style={{color:'var(--green)'}}>✓ Done</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating stat cards */}
            <div className="hm-float-stat stat-1 glass-card">
              <div className="float-stat-num pink-text">62%</div>
              <div className="float-stat-label">Faster delivery</div>
            </div>
            <div className="hm-float-stat stat-2 glass-card">
              <div className="float-stat-num green-text">48%</div>
              <div className="float-stat-label">Less missed tasks</div>
            </div>
          </div>
        </div>

        <div className="hm-strip">
          {['Kanban Board','Priority Levels','Due Dates','Status Tracking','Task History','Always Free','Fast & Secure','Zero Clutter'].map(t => (
            <span key={t} className="hm-strip-tag">✦ {t}</span>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="hm-stats">
        <div className="hm-stats-inner">
          {[
            { num:'62%', label:'Faster task delivery', color:'var(--pink)' },
            { num:'48%', label:'Fewer missed deadlines', color:'var(--purple)' },
            { num:'80%', label:'Completed on time', color:'var(--green)' },
            { num:'∞', label:'Free forever', color:'var(--blue)' },
          ].map((s,i) => (
            <div key={i} className="hm-stat">
              <div className="hm-stat-num" style={{color: s.color, textShadow:`0 0 20px ${s.color}`}}>{s.num}</div>
              <div className="hm-stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="hm-features">
        <div className="hm-sec-inner">
          <div className="hm-sec-head">
            <div className="tag tag-blue" style={{marginBottom:'16px'}}>Features</div>
            <h2 className="hm-sec-title">Everything you need.<br />Nothing you don't.</h2>
          </div>
          <div className="hm-feat-grid">
            {[
              { icon:'⬡', title:'Kanban Board', desc:'Three-column board — To-Do, In Progress, Done. Move tasks as work progresses.', color:'var(--pink)', dim:'var(--pink-dim)', border:'rgba(255,77,141,0.2)' },
              { icon:'◈', title:'Priority System', desc:'High, Medium, Low — color-coded and glowing so you always know what matters most.', color:'var(--purple)', dim:'var(--purple-dim)', border:'rgba(155,92,255,0.2)' },
              { icon:'◷', title:'Due Date Tracking', desc:'Set deadlines and stay ahead. Every task has a timeline, nothing slips through.', color:'var(--green)', dim:'var(--green-dim)', border:'rgba(0,229,160,0.2)' },
              { icon:'◉', title:'Task History', desc:'Your profile tracks everything — completed tasks, stats, and your productivity story.', color:'var(--blue)', dim:'var(--blue-dim)', border:'rgba(77,158,255,0.2)' },
            ].map((f,i) => (
              <div key={i} className="hm-feat-card glass-card" style={{'--fc':'var(--border)', '--fc-h':f.border}}>
                <div className="hm-feat-icon" style={{background:f.dim, color:f.color, border:`1px solid ${f.border}`}}>{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="hm-how">
        <div className="hm-sec-inner">
          <div className="hm-how-grid">
            <div>
              <div className="tag tag-green" style={{marginBottom:'20px'}}>How it works</div>
              <h2 className="hm-sec-title" style={{fontSize:'42px'}}>Up and running<br />in 3 steps.</h2>
              <div className="hm-steps">
                {[
                  { n:'01', title:'Create your account', desc:'Sign up free — no card, no hassle.', color:'var(--pink)' },
                  { n:'02', title:'Add your tasks', desc:'Drop tasks into the board with priorities and due dates.', color:'var(--purple)' },
                  { n:'03', title:'Move & complete', desc:'Drag tasks across columns as you make progress.', color:'var(--green)' },
                ].map(s => (
                  <div key={s.n} className="hm-step glass-card">
                    <div className="hm-step-num mono" style={{color:s.color}}>{s.n}</div>
                    <div>
                      <div className="hm-step-title">{s.title}</div>
                      <div className="hm-step-desc">{s.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/register" className="btn-primary" style={{marginTop:'32px', display:'inline-block'}}>Start Free →</Link>
            </div>

            <div className="hm-how-visual">
              <div className="hm-progress-card glass-card">
                <div className="hm-pc-title">Today's Overview</div>
                <div className="hm-pc-stats">
                  {[
                    { label:'Total Tasks', val:8, color:'var(--blue)' },
                    { label:'Completed', val:5, color:'var(--green)' },
                    { label:'In Progress', val:2, color:'var(--purple)' },
                    { label:'High Priority', val:1, color:'var(--pink)' },
                  ].map(p => (
                    <div key={p.label} className="hm-pc-row">
                      <span>{p.label}</span>
                      <div className="hm-pc-bar">
                        <div className="hm-pc-fill" style={{width:`${(p.val/8)*100}%`, background:p.color, boxShadow:`0 0 8px ${p.color}`}}></div>
                      </div>
                      <span style={{color:p.color, fontWeight:700, minWidth:'16px', textAlign:'right'}}>{p.val}</span>
                    </div>
                  ))}
                </div>
                <div className="hm-pc-rate">
                  <span>Completion rate</span>
                  <span className="hm-gradient-text" style={{fontSize:'22px', fontWeight:700}}>62%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="hm-cta">
        <div className="hm-cta-orb cta-orb-1"></div>
        <div className="hm-cta-orb cta-orb-2"></div>
        <div className="hm-sec-inner" style={{textAlign:'center', position:'relative', zIndex:1}}>
          <div className="tag tag-pink" style={{marginBottom:'24px'}}>✦ Ready to start?</div>
          <h2 className="hm-cta-title">Stop juggling tasks.<br /><span className="hm-gradient-text">Start owning them.</span></h2>
          <p style={{color:'var(--gray-light)', fontSize:'16px', margin:'20px auto 0', maxWidth:'440px'}}>
            Free forever. No limits. Beautiful by default.
          </p>
          <Link to="/register" className="btn-primary" style={{padding:'16px 44px', fontSize:'16px', marginTop:'36px', display:'inline-block'}}>
            Enter Voidboard →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="hm-footer">
        <div className="hm-footer-inner">
          <div className="hm-footer-logo">
            <div className="nb-logo-icon" style={{width:'26px', height:'26px', fontSize:'12px'}}>V</div>
            <span style={{fontWeight:700, fontSize:'16px'}}>Voidboard</span>
          </div>
          <div className="hm-footer-links">
            {[['/', 'Features'], ['/login', 'Sign In'], ['/register', 'Sign Up'], ['/profile', 'Profile']].map(([to, label]) => (
              <Link key={label} to={to}>{label}</Link>
            ))}
          </div>
          <p style={{color:'var(--gray)', fontSize:'13px'}}>© 2025 Voidboard. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}