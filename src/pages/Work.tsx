import { Link } from 'react-router-dom'
import { civicProjects, completedProjects } from '../data/content'

export default function Work() {
  const list = [...completedProjects, ...civicProjects]

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Portfolio</p>
          <h1>Work that is meant to be lived in.</h1>
          <p className="lede" style={{ marginTop: 20 }}>
            Custom homes, renovations, and civic landscape — Toronto and abroad. Each project is design and
            construction held as one commission.
          </p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="wrap work-list">
          {list.map((project) => (
            <Link className="work-row" key={project.slug} to={`/work/${project.slug}`}>
              <div className="work-photo">
                <img src={project.hero} alt={project.title} />
              </div>
              <div className="work-copy">
                <p className="eyebrow">
                  {project.type} · {project.year}
                </p>
                <h2>{project.title}</h2>
                <p className="lede">{project.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
