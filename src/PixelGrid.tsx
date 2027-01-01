import type { CSSProperties } from 'react'
import { GRID, glyphs, type GlyphName } from './glyphs'

const centre = (GRID - 1) / 2

// The delay grows with distance from the centre, so a change spreads outward.
// It depends only on position, so it is worked out once and not on each render.
const delays = Array.from({ length: GRID * GRID }, (_, i) => {
  const x = (i % GRID) - centre
  const y = Math.floor(i / GRID) - centre
  return Math.round(Math.hypot(x, y) * 32)
})

export default function PixelGrid({ glyph }: { glyph: GlyphName }) {
  const cells = glyphs[glyph].join('')
  return (
    // Decorative: the text beside each grid already says what it shows.
    <div className="grid" aria-hidden="true">
      {delays.map((delay, i) => (
        // Index keys are deliberate. Cells never move, and keeping the same
        // element for each position is what makes the CSS transition run.
        <i
          key={i}
          className={cells[i] === '#' ? 'on' : undefined}
          style={{ '--d': `${delay}ms` } as CSSProperties}
        />
      ))}
    </div>
  )
}
