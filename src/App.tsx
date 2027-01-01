import { useState } from 'react'
import PixelGrid from './PixelGrid'
import { history, me, projects, skills, type Project } from './content'
import type { GlyphName } from './glyphs'

const slug = (name: string) => name.toLowerCase().replace(/\s+/g, '-')

function ProjectText({ p }: { p: Project }) {
  return (
    <div className="ptext">
      <h3>{p.name}</h3>
      <p className="what">{p.what}</p>
      <p className="role">{p.role}</p>
      <ul>
        {p.did.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
      <p className="stack">{p.stack}</p>
      {p.links.length > 0 && (
        <p className="links">
          {p.links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </p>
      )}
    </div>
  )
}

export default function App() {
  // The hero opens on the 3 from the domain name and changes to a project's
  // picture when that project is picked.
  const [glyph, setGlyph] = useState<GlyphName>('three')
  const picked = projects.find((p) => p.glyph === glyph)

  const contacts = [
    me.email && { label: me.email, href: `mailto:${me.email}` },
    me.linkedin && { label: 'LinkedIn', href: me.linkedin },
    { label: 'GitHub', href: me.github },
    me.cv && { label: 'Download my CV', href: me.cv },
  ].filter((c): c is { label: string; href: string } => Boolean(c))

  return (
    <>
      <header className="hero" id="top">
        <div className="intro">
          <nav aria-label="Main">
            <a className="mark" href="#top">dav3exe</a>
            <a href="#work">Work</a>
            <a href="#background">Background</a>
            <a href="#contact">Contact</a>
          </nav>
          {me.underConstruction && (
            <div className="wip">
              {/* A loading bar that never gets there, drawn with the same cells as the pictures. */}
              <div className="bar" aria-hidden="true">
                {Array.from({ length: 13 }, (_, i) => (
                  <i key={i} className={i < 8 ? 'done' : i === 8 ? 'stuck' : undefined} />
                ))}
              </div>
              <p>{me.underConstruction}</p>
            </div>
          )}
          <div>
            <h1>{me.name} is a full stack developer in Lagos.</h1>
            <p className="lead">
              I build web apps end to end in TypeScript, from the screens people use to the payments and data
              behind them.
            </p>
          </div>
        </div>

        <div className="display">
          <PixelGrid glyph={glyph} />
          <div className="picker" role="group" aria-label="Preview a project">
            {projects.map((p) => (
              <button
                key={p.name}
                aria-pressed={p.glyph === glyph}
                // Pressing the active one again goes back to the 3.
                onClick={() => setGlyph(p.glyph === glyph ? 'three' : p.glyph)}
              >
                {p.name}
              </button>
            ))}
          </div>
          {/* Fixed height in CSS, so picking a project never shifts the page. */}
          <p className="caption" aria-live="polite">
            {picked ? (
              <>
                {picked.what} <a href={`#${slug(picked.name)}`}>See {picked.name}</a>
              </>
            ) : (
              'Pick a project to see what it does.'
            )}
          </p>
        </div>
      </header>

      <main>
        <section id="work" aria-labelledby="work-h">
          <h2 id="work-h">Work</h2>
          {projects.map((p, i) => (
            <article key={p.name} id={slug(p.name)} className={i === 0 ? 'project feature' : 'project'}>
              <PixelGrid glyph={p.glyph} />
              <ProjectText p={p} />
            </article>
          ))}
        </section>

        <section id="background" aria-labelledby="bg-h">
          <h2 id="bg-h">Background</h2>
          <div className="cols">
            <ol className="history">
              {history.map((h) => (
                <li key={h.title}>
                  <span>{h.when}</span>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <dl>
              {skills.map((s) => (
                <div key={s.area}>
                  <dt>{s.area}</dt>
                  <dd>{s.items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer id="contact">
        <h2>I’m looking for a junior developer or internship role.</h2>
        <p className="contacts">
          {contacts.map((c) => (
            <a key={c.href} href={c.href}>
              {c.label}
            </a>
          ))}
        </p>
      </footer>
    </>
  )
}
