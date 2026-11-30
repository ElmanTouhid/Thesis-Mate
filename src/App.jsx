// Core application component and route configuration.
import { useEffect, useMemo, useState } from 'react'
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom'
// Reusable UI components imported for consistent application styling.
import { Badge } from './components/ui/badge'
import { Button } from './components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card'
import { Input } from './components/ui/input'
import { Progress } from './components/ui/progress'
import { Textarea } from './components/ui/textarea'

// Browser-storage key and default workspace shape used across the app.
const STORAGE_KEY = 'thesisMateWorkspace'
const defaultWorkspace = {
  title: '', field: '', supervisor: '', abstract: '', objectives: [],
  chapters: [
    { id: 'chapter-1', title: 'Introduction', completed: false },
    { id: 'chapter-2', title: 'Literature Review', completed: false },
    { id: 'chapter-3', title: 'Research Methodology', completed: false },
    { id: 'chapter-4', title: 'Results and Discussion', completed: false },
    { id: 'chapter-5', title: 'Conclusion', completed: false },
  ],
}

// Loads persisted workspace data and restores defaults for incomplete or invalid data.
function loadWorkspace() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) return defaultWorkspace
    const parsed = JSON.parse(saved)
    return {
      ...defaultWorkspace, ...parsed,
      objectives: Array.isArray(parsed.objectives) ? parsed.objectives : [],
      chapters: Array.isArray(parsed.chapters) ? parsed.chapters : defaultWorkspace.chapters,
    }
  } catch {
    return defaultWorkspace
  }
}

// Displays the main navigation and identifies the active page.
function Navbar() {
  const links = [{ name: 'Dashboard', path: '/' }, { name: 'Research', path: '/research' }, { name: 'About', path: '/about' }]
  return (
    <header className="navbar">
      <NavLink to="/" className="logo" aria-label="ThesisMate home">Thesis<span>Mate.</span></NavLink>
      <nav className="nav-links" aria-label="Main navigation">
        {links.map((link) => <NavLink key={link.path} to={link.path} end={link.path === '/'} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>{link.name}</NavLink>)}
      </nav>
      <div className="nav-profile"><div className="profile-avatar" aria-hidden="true">S</div><span>Student Workspace</span></div>
    </header>
  )
}

// Provides a reusable heading and optional action for page sections.
function SectionHeading({ eyebrow, title, description, action }) {
  return <div className="section-heading"><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{description && <p className="section-description">{description}</p>}</div>{action}</div>
}

// Shows a single labeled statistic card on the dashboard.
function StatCard({ icon, label, value, note }) {
  return <Card className="stat-card"><CardContent><span className="stat-icon" aria-hidden="true">{icon}</span><p>{label}</p><h3>{value}</h3><span className="stat-note">{note}</span></CardContent></Card>
}

// Presents the dashboard overview and links to the research workspace.
function Dashboard({ workspace, progress, completedObjectives, completedChapters }) {
  return (
    <main className="page-container">
      {/* Welcome section: introduces the product and provides the main workspace call to action. */}
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">YOUR ACADEMIC WORKSPACE</p>
          <h1>Turn your research into <span>reality.</span></h1>
          <p className="hero-description">Organize your ideas, track your progress, and keep your thesis journey moving forward.</p>
          <NavLink to="/research" className="primary-button">Open my workspace <span aria-hidden="true">→</span></NavLink>
        </div>
        <div className="hero-visual" aria-hidden="true"><div className="visual-icon">✦</div><p>One idea at a time.</p><span>Your research journey starts here.</span></div>
      </section>
      {/* Overview heading: summarizes the saved research data available to the student. */}
      <SectionHeading eyebrow="OVERVIEW" title="Your research at a glance" description="A quick look at the work saved in this browser." action={<Badge variant="success">Saved on this device</Badge>} />
      {/* Statistics grid: gives a quick count of thesis setup, objectives, and chapter progress. */}
      <section className="stats-grid">
        <StatCard icon="📚" label="Thesis project" value={workspace.title ? '01' : '—'} note={workspace.title ? 'Project details added' : 'Add your thesis details'} />
        <StatCard icon="🎯" label="Objectives completed" value={String(completedObjectives).padStart(2, '0')} note={workspace.objectives.length + ' objectives added'} />
        <StatCard icon="📈" label="Overall progress" value={progress + '%'} note={completedChapters + ' of 5 chapters completed'} />
      </section>
      {/* Progress card: visualizes overall thesis completion across objectives and chapters. */}
      <Card className="progress-card">
        <CardHeader><div><CardTitle>{workspace.title.trim() || 'Your thesis project'}</CardTitle><CardDescription>Overall thesis completion</CardDescription></div><strong className="progress-value">{progress}%</strong></CardHeader>
        <CardContent><Progress value={progress} /><div className="progress-labels"><span>Getting started</span><span>Completed</span></div></CardContent>
      </Card>
      {/* Motivational reminder: encourages consistent progress and reinforces the app's purpose. */}
      <section className="bottom-section"><div><p className="eyebrow">A LITTLE REMINDER</p><h2>Great research takes time.</h2><p>Stay organized, stay curious, and keep making progress.</p></div><div className="bottom-decoration" aria-hidden="true">✧</div></section>
    </main>
  )
}

// Collects and validates the student's thesis details.
function ThesisDetailsForm({ workspace, onSave }) {
  const [form, setForm] = useState({ title: workspace.title, field: workspace.field, supervisor: workspace.supervisor, abstract: workspace.abstract })
  // Tracks field-level validation messages and clears or updates them as the user edits.
  const [errors, setErrors] = useState({})
  const [savedMessage, setSavedMessage] = useState('')

  // Updates one controlled form field and removes stale feedback for that field.
  function updateField(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    setSavedMessage('')
  }

  // Validates required thesis information before saving it to the workspace.
  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = {}
    if (form.title.trim().length < 5) nextErrors.title = 'Enter a thesis title with at least 5 characters.'
    if (!form.field.trim()) nextErrors.field = 'Please enter your field of study.'
    if (form.abstract.trim().length < 30) nextErrors.abstract = 'Your summary must contain at least 30 characters.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) { setSavedMessage(''); return }
    onSave({ ...workspace, title: form.title.trim(), field: form.field.trim(), supervisor: form.supervisor.trim(), abstract: form.abstract.trim() })
    setSavedMessage('Thesis details saved successfully.')
  }

  return (
    <Card>
      <CardHeader><CardTitle>Thesis details</CardTitle><CardDescription>Fill in the basic information about your research project.</CardDescription></CardHeader>
      <CardContent>
        {/* Controlled form: captures project metadata and exposes accessible validation feedback. */}
        <form className="form-grid" onSubmit={handleSubmit} noValidate>
          <div className="form-field full-width"><label htmlFor="thesis-title">Thesis title <span className="required-mark">*</span></label><Input id="thesis-title" name="title" value={form.title} onChange={updateField} placeholder="e.g. The impact of AI on education" aria-invalid={Boolean(errors.title)} aria-describedby={errors.title ? 'title-error' : undefined} />{errors.title && <p className="field-error" id="title-error">{errors.title}</p>}</div>
          <div className="form-field"><label htmlFor="study-field">Field of study <span className="required-mark">*</span></label><Input id="study-field" name="field" value={form.field} onChange={updateField} placeholder="e.g. Computer Science" aria-invalid={Boolean(errors.field)} aria-describedby={errors.field ? 'field-error' : undefined} />{errors.field && <p className="field-error" id="field-error">{errors.field}</p>}</div>
          <div className="form-field"><label htmlFor="supervisor">Supervisor</label><Input id="supervisor" name="supervisor" value={form.supervisor} onChange={updateField} placeholder="Supervisor's name (optional)" /></div>
          <div className="form-field full-width"><label htmlFor="thesis-abstract">Research summary <span className="required-mark">*</span></label><Textarea id="thesis-abstract" name="abstract" value={form.abstract} onChange={updateField} placeholder="Briefly describe the problem, purpose, and direction of your research..." rows={5} aria-invalid={Boolean(errors.abstract)} aria-describedby={errors.abstract ? 'abstract-error' : 'abstract-help'} />{errors.abstract ? <p className="field-error" id="abstract-error">{errors.abstract}</p> : <p className="field-hint" id="abstract-help">{form.abstract.trim().length}/30 minimum characters</p>}</div>
          <div className="form-actions full-width"><Button type="submit">Save thesis details</Button>{savedMessage && <span className="success-message" role="status">{savedMessage}</span>}</div>
        </form>
      </CardContent>
    </Card>
  )
}

// Manages the creation, completion, and deletion of research objectives.
function ObjectiveTracker({ objectives, onAdd, onToggle, onDelete }) {
  const [newObjective, setNewObjective] = useState('')
  const [error, setError] = useState('')
  // Validates and submits a new objective to the parent workspace state.
  function handleSubmit(event) {
    event.preventDefault()
    if (newObjective.trim().length < 5) { setError('Write an objective with at least 5 characters.'); return }
    onAdd(newObjective.trim())
    setNewObjective('')
    setError('')
  }
  return (
    <Card>
      <CardHeader><CardTitle>Research objectives</CardTitle><CardDescription>Break your research into clear, achievable goals.</CardDescription></CardHeader>
      <CardContent>
        {/* Objective entry: adds clear, measurable research goals. */}
        <form className="objective-form" onSubmit={handleSubmit} noValidate><Input value={newObjective} onChange={(event) => { setNewObjective(event.target.value); setError('') }} placeholder="Add a research objective..." aria-label="New research objective" aria-invalid={Boolean(error)} /><Button type="submit">Add objective</Button></form>
        {error && <p className="field-error objective-error" role="alert">{error}</p>}
        {/* Objective list: shows an empty state or lets students complete and delete goals. */}
        {objectives.length === 0 ? <div className="empty-state"><span aria-hidden="true">✦</span><p>No objectives yet. Add your first research goal above.</p></div> : (
          <ul className="objective-list">{objectives.map((objective) => <li className={objective.completed ? 'objective-item completed' : 'objective-item'} key={objective.id}><label className="objective-label"><input type="checkbox" checked={objective.completed} onChange={() => onToggle(objective.id)} /><span>{objective.text}</span></label><Button type="button" variant="ghost" size="icon" aria-label={'Delete ' + objective.text} onClick={() => onDelete(objective.id)}>×</Button></li>)}</ul>
        )}
      </CardContent>
    </Card>
  )
}

// Tracks and summarizes completion of the five thesis chapters.
function ChapterTracker({ chapters, onToggle }) {
  const completed = chapters.filter((chapter) => chapter.completed).length
  return (
    <Card>
      <CardHeader><CardTitle>Chapter progress</CardTitle><CardDescription>Mark each chapter as you complete it.</CardDescription></CardHeader>
      <CardContent>
        {/* Chapter summary: displays the completed count, percentage, and progress bar. */}
        <div className="chapter-summary"><span>{completed} of {chapters.length} completed</span><Badge variant={completed === chapters.length ? 'success' : 'secondary'}>{Math.round((completed / chapters.length) * 100)}%</Badge></div>
        <Progress value={(completed / chapters.length) * 100} />
        {/* Chapter list: provides controls to mark each chapter complete or pending. */}
        <ul className="chapter-list">{chapters.map((chapter, index) => <li className="chapter-item" key={chapter.id}><span className="chapter-number">{String(index + 1).padStart(2, '0')}</span><span className={chapter.completed ? 'chapter-name completed' : 'chapter-name'}>{chapter.title}</span><Button type="button" size="sm" variant={chapter.completed ? 'outline' : 'secondary'} onClick={() => onToggle(chapter.id)}>{chapter.completed ? 'Mark pending' : 'Mark complete'}</Button></li>)}</ul>
      </CardContent>
    </Card>
  )
}

// Coordinates all editing and tracking features on the research workspace page.
function Research({ workspace, setWorkspace }) {
  // Creates a new objective and adds it to the shared workspace state.
  function addObjective(text) {
    setWorkspace((current) => ({ ...current, objectives: [...current.objectives, { id: String(Date.now()), text, completed: false }] }))
  }
  // Toggles whether a research objective has been completed.
  function toggleObjective(id) {
    setWorkspace((current) => ({ ...current, objectives: current.objectives.map((item) => item.id === id ? { ...item, completed: !item.completed } : item) }))
  }
  // Removes an objective by matching its unique identifier.
  function deleteObjective(id) {
    setWorkspace((current) => ({ ...current, objectives: current.objectives.filter((item) => item.id !== id) }))
  }
  // Toggles the completion status of a thesis chapter.
  function toggleChapter(id) {
    setWorkspace((current) => ({ ...current, chapters: current.chapters.map((chapter) => chapter.id === id ? { ...chapter, completed: !chapter.completed } : chapter) }))
  }
  return (
    <main className="page-container research-page">
      {/* Page introduction: explains that thesis details, goals, and progress are combined here. */}
      <p className="eyebrow">YOUR WORKSPACE</p><h1>Research <span>Workspace</span></h1>
      <p className="page-intro">Keep your thesis information, research goals, and chapter progress together.</p>
      {/* Research layout: separates editable project details from chapter progress and guidance. */}
      <div className="research-layout"><div className="research-main"><ThesisDetailsForm workspace={workspace} onSave={setWorkspace} /><ObjectiveTracker objectives={workspace.objectives} onAdd={addObjective} onToggle={toggleObjective} onDelete={deleteObjective} /></div><aside className="research-side"><ChapterTracker chapters={workspace.chapters} onToggle={toggleChapter} /><Card className="tip-card"><CardHeader><CardTitle>Research tip</CardTitle></CardHeader><CardContent><p>Set small, measurable objectives. Completing one at a time makes a large research project easier to manage.</p></CardContent></Card></aside></div>
    </main>
  )
}

// Describes the application's purpose and the React concepts demonstrated.
function About() {
  return <main className="page-container simple-page"><p className="eyebrow">GET TO KNOW US</p><h1>About <span>ThesisMate.</span></h1><p>ThesisMate is a simple workspace designed to help students organize thesis projects, manage research objectives, and track chapter progress.</p><Card className="about-card"><CardHeader><CardTitle>Built for focused research</CardTitle><CardDescription>A small project demonstrating the core ideas of modern React development.</CardDescription></CardHeader><CardContent><p>ThesisMate uses controlled forms, validation, reusable components, React Hooks, client-side routing, and locally saved workspace data.</p></CardContent></Card></main>
}

// Root state, persistence, progress calculations, routing, and app-wide layout.
function App() {
  const [workspace, setWorkspace] = useState(loadWorkspace)
  // Persists workspace changes so data remains available after a page refresh.
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(workspace)) } catch { /* App remains usable if storage is unavailable. */ }
  }, [workspace])
  // Derives completed totals used by dashboard statistics and overall progress.
  const completedObjectives = workspace.objectives.filter((item) => item.completed).length
  const completedChapters = workspace.chapters.filter((chapter) => chapter.completed).length
  // Calculates overall completion once per relevant workspace-state change.
  const progress = useMemo(() => {
    const totalItems = workspace.objectives.length + workspace.chapters.length
    return totalItems === 0 ? 0 : Math.round(((completedObjectives + completedChapters) / totalItems) * 100)
  }, [workspace.objectives, workspace.chapters, completedObjectives, completedChapters])
  return (
    <BrowserRouter>
      {/* Shared application shell: navigation, routed pages, and footer remain available globally. */}
      <div className="app"><Navbar /><Routes>
        {/* Route configuration: maps URLs to the dashboard, workspace, about, and fallback pages. */}
        <Route path="/" element={<Dashboard workspace={workspace} progress={progress} completedObjectives={completedObjectives} completedChapters={completedChapters} />} />
        <Route path="/research" element={<Research workspace={workspace} setWorkspace={setWorkspace} />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<main className="page-container simple-page"><h1>Page not found</h1><NavLink to="/" className="primary-button">Return to dashboard</NavLink></main>} />
      </Routes><footer className="site-footer">ThesisMate <span>✦</span> Make progress, one chapter at a time.</footer></div>
    </BrowserRouter>
  )
}
export default App
