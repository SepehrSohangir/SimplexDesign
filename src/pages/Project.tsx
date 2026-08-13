import { Link, Navigate, useParams } from 'react-router-dom'
import Gallery from '../components/Gallery'
import { getProject } from '../data/content'

export default function Project() {
  const { slug } = useParams()
  const project = slug ? getProject(slug) : undefined

  if (!project) return <Navigate to="/work" replace />

  return (
    <>
      <section className="case-hero">
        <img src={project.hero} alt={project.title} />
        <div className="case-title">
          <p className="eyebrow">
            {project.location} · {project.year}
          </p>
          <h1>{project.title}</h1>
          <p className="lede" style={{ color: '#d9d0c3', marginTop: 12 }}>
            {project.subtitle}
          </p>
        </div>
      </section>
      <section className="section">
        <div className="wrap case-layout">
          <div>
            <p className="eyebrow">The commission</p>
            {project.description.map((p) => (
              <p key={p} className="lede" style={{ marginTop: 16 }}>
                {p}
              </p>
            ))}
            {project.catalogue && (
              <p style={{ marginTop: 28 }}>
                <a className="btn ghost" href={project.catalogue} target="_blank" rel="noreferrer">
                  Download catalogue
                </a>
              </p>
            )}
            <div className="specs">
              {project.specs.map((spec) => (
                <div className="spec" key={spec.label}>
                  <span>{spec.label}</span>
                  <b>{spec.value}</b>
                </div>
              ))}
            </div>
            <p style={{ marginTop: 36 }}>
              <Link to="/work" className="lede">
                ← All work
              </Link>
            </p>
          </div>
          <Gallery images={project.gallery} alt={project.title} />
        </div>
      </section>
    </>
  )
}
