import './App.css'

const features = [
  {
    title: 'Authentication and Roles',
    text: 'Secure signup, login, Google OAuth, JWT sessions, and role-based access for Admin, Organizer, and Participant users.',
  },
  {
    title: 'Event Management',
    text: 'Create, edit, approve, and manage online or offline events with status tracking, media uploads, and organizer ownership.',
  },
  {
    title: 'Registrations and Activity',
    text: 'Let participants register, cancel with notifications, and review their complete event history from one profile space.',
  },
]

const quickStats = [
  { label: 'Target Port', value: '5000' },
  { label: 'Core APIs', value: '4 routers' },
  { label: 'User Roles', value: '3 roles' },
]

const apiGroups = [
  '/api/auth',
  '/api/events',
  '/api/registration',
  '/api/users',
]

function App() {
  return (
    <div className="app-shell">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">XEvents Platform</p>
          <h1>Manage events, registrations, and roles from one system.</h1>
          <p className="hero-text">
            This frontend now reflects the event management product direction,
            with backend-ready modules for authentication, organizers,
            participants, dashboards, and event workflows.
          </p>
          <div className="hero-actions">
            <a href="#features">Explore Features</a>
            <a href="#api" className="secondary-action">
              View API Structure
            </a>
          </div>
        </div>

        <aside className="hero-card">
          <h2>Project Snapshot</h2>
          <div className="stats-grid">
            {quickStats.map((item) => (
              <article key={item.label} className="stat-card">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </article>
            ))}
          </div>
          <p className="hero-note">
            Admin seed user required:
            <br />
            <span>crio.do.test@example.com / 12345678</span>
          </p>
        </aside>
      </section>

      <section className="content-section" id="features">
        <div className="section-heading">
          <p className="eyebrow">Core Modules</p>
          <h2>Everything the events app needs to scale cleanly.</h2>
        </div>
        <div className="feature-grid">
          {features.map((feature) => (
            <article key={feature.title} className="feature-card">
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section split-layout">
        <article className="panel">
          <p className="eyebrow">Admin Workflow</p>
          <h2>Approval, moderation, and platform-wide control.</h2>
          <ul>
            <li>Approve or remove organizer-submitted events</li>
            <li>Review participation trends and registration counts</li>
            <li>Manage users with role-aware permissions</li>
          </ul>
        </article>

        <article className="panel" id="api">
          <p className="eyebrow">REST Endpoints</p>
          <h2>Organized route groups for a scalable Express backend.</h2>
          <div className="api-list">
            {apiGroups.map((group) => (
              <code key={group}>{group}</code>
            ))}
          </div>
        </article>
      </section>
    </div>
  )
}

export default App
