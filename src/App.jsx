export default function App() {
  return (
    <div className="page">
      <header className="hero">
        <div className="overlay" />
        <div className="hero-content">
          <p className="eyebrow">CULTURE · BUSINESS · BESPOKE</p>
          <h1>China, curated around your purpose.</h1>
          <p className="subcopy">
            From cultural journeys and wellness routes to factory visits, trade fairs,
            and custom multi-city plans, we help overseas visitors access the right opportunities in China.
          </p>
          <div className="actions">
            <button>Start an Inquiry</button>
            <button className="secondary">Explore Solutions</button>
          </div>
        </div>
      </header>

      <section className="section">
        <p className="section-label">SOLUTIONS</p>
        <h2>Flexible support, depending on what you need.</h2>
        <div className="cards">
          <div className="card">
            <h3>Culture Journeys</h3>
            <p>Thoughtfully matched routes for heritage, food, wellness, tea, and local discovery across China.</p>
          </div>
          <div className="card">
            <h3>Business Visits</h3>
            <p>Support for factory visits, trade fairs, supplier meetings, and multi-city business travel planning.</p>
          </div>
          <div className="card">
            <h3>Bespoke Requests</h3>
            <p>Tell us what you need, and we screen the right local resources for your purpose, timing, and budget.</p>
          </div>
        </div>
      </section>
    </div>
  )
}