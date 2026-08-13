import { Link } from 'react-router-dom'
import { processSteps, upcomingProjects } from '../data/content'

export default function Upcoming() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">On the boards</p>
          <h1>What we are building next.</h1>
          <p className="lede" style={{ marginTop: 20 }}>
            Three Toronto houses currently in drawings or permit — an addition in midtown, a four-storey custom home,
            and a new detached residence in Willowdale.
          </p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="wrap work-list">
          {upcomingProjects.map((project) => (
            <Link className="work-row" key={project.slug} to={`/work/${project.slug}`}>
              <div className="work-photo">
                <img src={project.hero} alt={project.title} />
              </div>
              <div className="work-copy">
                <p className="eyebrow">
                  {project.status === 'upcoming' ? 'Upcoming' : project.type} · {project.year}
                </p>
                <h2>{project.title}</h2>
                <p className="lede">{project.summary}</p>
                {project.area && <p className="lede">{project.area}</p>}
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="section paper">
        <div className="wrap">
          <p className="eyebrow">Scope</p>
          <h2 className="kicker" style={{ marginBottom: 40 }}>
            Our involvement, start to finish.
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
    </>
  )
}
