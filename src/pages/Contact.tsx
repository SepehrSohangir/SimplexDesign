import { useState, type FormEvent } from 'react'
import { studio } from '../data/content'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') ?? '')
    const email = String(data.get('email') ?? '')
    const phone = String(data.get('phone') ?? '')
    const type = String(data.get('type') ?? '')
    const message = String(data.get('message') ?? '')
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nProject: ${type}\n\n${message}`,
    )
    window.location.href = `mailto:${studio.email}?subject=${encodeURIComponent('Project enquiry — Simplex Design')}&body=${body}`
    setSent(true)
  }

  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Contact</p>
          <h1>Tell us about the house you want to live in.</h1>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap contact-grid">
          <div>
            <div className="office">
              <p className="eyebrow">Toronto office</p>
              <h3>{studio.toronto.city}</h3>
              <p className="lede">{studio.hours}</p>
              {studio.toronto.phones.map((phone) => (
                <p key={phone}>
                  <a href={`tel:${phone.replace(/[^\d+]/g, '')}`}>{phone}</a>
                </p>
              ))}
              <p>
                <a href={`mailto:${studio.toronto.email}`}>{studio.toronto.email}</a>
              </p>
            </div>
            <div className="office">
              <p className="eyebrow">Tehran office</p>
              <h3>{studio.tehran.city}</h3>
              <p className="lede">{studio.hours}</p>
              {studio.tehran.phones.map((phone) => (
                <p key={phone}>
                  <a href={`tel:${phone.replace(/[^\d+]/g, '')}`}>{phone}</a>
                </p>
              ))}
              <p>
                <a href={`mailto:${studio.tehran.email}`}>{studio.tehran.email}</a>
              </p>
            </div>
            <p>
              <a href={studio.instagram} target="_blank" rel="noreferrer">
                Instagram
              </a>
            </p>
          </div>
          <div>
            {sent ? (
              <div className="form-success">
                Your mail client should open with the enquiry. If it does not, write to {studio.email} and we will
                reply during studio hours.
              </div>
            ) : (
              <form onSubmit={onSubmit}>
                <p className="eyebrow">Direct message</p>
                <h2 className="kicker" style={{ fontSize: 40, marginBottom: 12 }}>
                  Have a project in mind?
                </h2>
                <label>
                  Name *
                  <input name="name" required placeholder="Your name" />
                </label>
                <label>
                  Email *
                  <input name="email" type="email" required placeholder="you@email.com" />
                </label>
                <label>
                  Phone
                  <input name="phone" type="tel" placeholder="Optional" />
                </label>
                <label>
                  Project type
                  <select name="type" defaultValue="Custom home">
                    <option>Custom home</option>
                    <option>Renovation / addition</option>
                    <option>Design only</option>
                    <option>Other</option>
                  </select>
                </label>
                <label>
                  Message *
                  <textarea name="message" required placeholder="Site, timeline, and what you hope to build." />
                </label>
                <button className="btn" type="submit">
                  Send enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
