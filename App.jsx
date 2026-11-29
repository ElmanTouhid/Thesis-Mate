
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'

function Navbar() {
  const links = [
    { name: 'Dashboard', path: '/' },
    { name: 'Research', path: '/research' },
    { name: 'About', path: '/about' },
  ]

  return (
    <nav className="navbar">
      <NavLink to="/" className="logo">
        Thesis<span>Mate.</span>
      </NavLink>

      <div className="nav-links">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === '/'}
            className={({ isActive }) =>
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            {link.name}
          </NavLink>
        ))}
      </div>

      <div className="nav-profile">
        <div className="profile-avatar">S</div>
        <span>Student Workspace</span>
      </div>
    </nav>
  )
}

function Dashboard() {
  return (
    <main className="page-container">
      <section className="hero-section">
        <div>
          <p className="eyebrow">YOUR ACADEMIC WORKSPACE</p>
          <h1>Turn your research into <span>reality.</span></h1>
          <p className="hero-description">
            Organize your ideas, track your progress, and keep your thesis
            journey moving forward.
          </p>
          <NavLink to="/research" className="primary-button">
            Open my workspace →
          </NavLink>
        </div>

        <div className="hero-visual">
          <div className="visual-icon">✦</div>
          <p>One idea at a time.</p>
          <span>Your research journey starts here.</span>
        </div>
      </section>

      <section className="section-heading">
        <div>
          <p className="eyebrow">OVERVIEW</p>
          <h2>Your research at a glance</h2>
        </div>
        <span className="status-pill">● Workspace ready</span>
      </section>

      <section className="stats-grid">
        <div className="stat-card">
          <span className="stat-icon">📚</span>
          <p>Active thesis</p>
          <h3>01</h3>
          <span className="stat-note">Your current project</span>
        </div>

        <div className="stat-card">
          <span className="stat-icon">🎯</span>
          <p>Objectives</p>
          <h3>00</h3>
          <span className="stat-note">Goals to complete</span>
        </div>

        <div className="stat-card">
          <span className="stat-icon">📈</span>
          <p>Overall progress</p>
          <h3>0%</h3>
          <span className="stat-note">Your journey begins here</span>
        </div>
      </section>

      <section className="bottom-section">
        <div>
          <p className="eyebrow">A LITTLE REMINDER</p>
          <h2>Great research takes time.</h2>
          <p>Stay organized, stay curious, and keep making progress.</p>
        </div>
        <div className="bottom-decoration">✧</div>
      </section>
    </main>
  )
}

function Research() {
  return (
    <main className="page-container simple-page">
      <p className="eyebrow">YOUR WORKSPACE</p>
      <h1>Research <span>Workspace</span></h1>
      <p>Manage your thesis details, objectives, and chapter progress here.</p>
    </main>
  )
}

function About() {
  return (
    <main className="page-container simple-page">
      <p className="eyebrow">GET TO KNOW US</p>
      <h1>About <span>ThesisMate.</span></h1>
      <p>
        ThesisMate is a simple workspace designed to help students organize
        their thesis projects and track their academic progress.
      </p>
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/research" element={<Research />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
