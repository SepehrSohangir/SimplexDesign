import { Link } from 'react-router-dom'
import { completedProjects, processSteps, studio, testimonials } from '../data/content'

export default function Home() {
  const featured = completedProjects.slice(0, 3)

  return (
    <>
      <section className="hero">
        <img className="hero-photo" src="/assets/melrose/3f20b_35.jpg" alt="Custom residence at 522 Melrose Avenue, Toronto" />
        <div className="hero-copy reveal">
          <p className="eyebrow">Toronto · Design-build</p>
          <h1>
            Houses, <em>held</em> from sketch to key.
          </h1>
          <p>
            {studio.tagline} Custom homes and renovations for families who want architecture and construction in one
            studio — twenty years of practice, Toronto and Tehran.
          </p>
          <div className="actions">
            <Link className="btn" to="/work">
              Selected work
            </Link>
            <Link className="btn ghost" to="/contact">
              Start a conversation
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <p className="eyebrow">The studio</p>
            <h2 className="kicker">One team for the drawing and the build.</h2>
          </div>
          <div>
            <p className="lede">
              Simplex Design is a custom-home atelier. We do not split architecture from construction. Planning,
              permits, millwork, and site are held by the same people — so the house you approve is the house you
              receive.
            </p>
            <div className="stats">
              <div className="stat">
                <b>20+</b>
                <span>Years of practice</span>
              </div>
              <div className="stat">
                <b>2</b>
                <span>Studios, two cities</span>
              </div>
              <div className="stat">
                <b>3</b>
                <span>Homes now in permit</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <p className="eyebrow" style={{ marginBottom: 28 }}>
            Selected residences
          </p>
          <div className="project-grid">
            <Link className="project-card tall" to={`/work/${featured[0].slug}`}>
              <img src={featured[0].hero} alt={featured[0].title} />
              <div className="meta">
                <small>
                  {featured[0].location} · {featured[0].year}
                </small>
                <h3>{featured[0].title}</h3>
              </div>
            </Link>
            <div className="stack">
              {featured.slice(1).map((project) => (
                <Link className="project-card" key={project.slug} to={`/work/${project.slug}`}>
                  <img src={project.hero} alt={project.title} />
                  <div className="meta">
                    <small>
                      {project.location} · {project.year}
                    </small>
                    <h3>{project.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section paper">
        <div className="wrap">
          <p className="eyebrow">How we work</p>
          <h2 className="kicker" style={{ margin: '0 0 48px', maxWidth: '18ch' }}>
            A single sequence. No hand-offs.
          </h2>
          <div className="process">
            {processSteps.map((step) => (
              <article key={step.number}>
                <div className="num">{step.number}</div>
                <h3>{step.title}</h3>
                <p className="lede">{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap quote-block">
          <p className="eyebrow">Clients</p>
          <blockquote>“{testimonials[0].quote}”</blockquote>
          <cite>
            {testimonials[0].name} — {testimonials[0].place}
          </cite>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap cta-band">
          <div>
            <p className="eyebrow">Enquire</p>
            <h2 className="kicker">Tell us about the house.</h2>
          </div>
          <Link className="btn" to="/contact">
            Contact the studio
          </Link>
        </div>
      </section>
    </>
  )
}
