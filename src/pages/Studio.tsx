import { Link } from 'react-router-dom'
import { studio, team, testimonials } from '../data/content'

export default function Studio() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">The atelier</p>
          <h1>Inspired by the problem. Built with discipline.</h1>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap split">
          <div>
            <p className="lede">
              Simplex Design is a Toronto design-build studio with more than twenty years of international practice.
              We plan, design, and construct custom residences — treating architecture, interiors, landscape, and
              construction as a single craft.
            </p>
            <p className="lede" style={{ marginTop: 20 }}>
              The work is not a catalogue of styles. It is a method: listen closely, draw precisely, build carefully.
              Houses in Avenue Road, Thornhill, and Willowdale sit beside civic landscape in Tehran and a residential
              tower on the Caspian — the same standard in every climate.
            </p>
          </div>
          <div className="stats" style={{ marginTop: 0, borderTop: 0, paddingTop: 0 }}>
            <div className="stat">
              <b>Inspired</b>
              <span>Constraints become the architecture.</span>
            </div>
            <div className="stat">
              <b>Creative</b>
              <span>Imagination, held to what can be built.</span>
            </div>
            <div className="stat">
              <b>Resourceful</b>
              <span>Worldwide experience, local execution.</span>
            </div>
          </div>
        </div>
        <div className="wrap">
          <img
            className="team-photo"
            src="/assets/brand/E4241F79-ED6A-464F-8662-E18E189F68B5.jpg"
            alt="Simplex Design leadership in Toronto"
          />
          <p className="eyebrow">People</p>
          <h2 className="kicker" style={{ margin: '8px 0 36px' }}>
            The studio
          </h2>
          <div className="team-grid">
            {team.map((person) => (
              <article className="team-card" key={person.email + person.name}>
                <h3>{person.name}</h3>
                <p>{person.role}</p>
                <a href={`mailto:${person.email}`}>{person.email}</a>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section paper">
        <div className="wrap quote-block">
          <p className="eyebrow">Kind words</p>
          <blockquote>“{testimonials[1].quote}”</blockquote>
          <cite>
            {testimonials[1].name} — {testimonials[1].place}
          </cite>
        </div>
      </section>
      <section className="section">
        <div className="wrap cta-band">
          <div>
            <p className="eyebrow">{studio.name}</p>
            <h2 className="kicker">Two offices. One standard.</h2>
            <p className="lede" style={{ marginTop: 12 }}>
              Toronto and Tehran — {studio.hours}
            </p>
          </div>
          <Link className="btn" to="/contact">
            Visit contact
          </Link>
        </div>
      </section>
    </>
  )
}
