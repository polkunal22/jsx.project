import { useEffect, useRef } from 'react'
import { BACKGROUND_THEMES } from '../../data/backgroundThemes'

const SPARKLE_NODES = [
  { id: 's1', top: '9%', left: '12%', size: 'h-1.5 w-1.5', delay: '0s' },
  { id: 's2', top: '16%', left: '78%', size: 'h-2 w-2', delay: '1.1s' },
  { id: 's3', top: '28%', left: '34%', size: 'h-1 w-1', delay: '2.2s' },
  { id: 's4', top: '38%', left: '89%', size: 'h-1.5 w-1.5', delay: '0.6s' },
  { id: 's5', top: '52%', left: '8%', size: 'h-2 w-2', delay: '1.7s' },
  { id: 's6', top: '61%', left: '66%', size: 'h-1 w-1', delay: '2.8s' },
  { id: 's7', top: '74%', left: '22%', size: 'h-1.5 w-1.5', delay: '0.9s' },
  { id: 's8', top: '83%', left: '84%', size: 'h-2 w-2', delay: '2.1s' },
  { id: 's9', top: '91%', left: '48%', size: 'h-1.5 w-1.5', delay: '1.4s' },
  { id: 's10', top: '21%', left: '54%', size: 'h-1 w-1', delay: '3.1s' },
]

function InteractiveBackground({ theme = 'aurora' }) {
  const spotlightRef = useRef(null)
  const palette = BACKGROUND_THEMES[theme] || BACKGROUND_THEMES.aurora

  useEffect(() => {
    let rafId = 0

    const handlePointerMove = (event) => {
      const x = event.clientX
      const y = event.clientY
      if (rafId) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        if (spotlightRef.current) {
          spotlightRef.current.style.setProperty('--mx', `${x}px`)
          spotlightRef.current.style.setProperty('--my', `${y}px`)
        }
      })
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 -z-10 overflow-hidden select-none transition-colors duration-700 ${palette.base}`}
    >
      {/* Living Animated Aurora Mesh Ribbons */}
      <div
        className={`animate-aurora-1 absolute -top-36 -left-24 h-[44rem] w-[44rem] rounded-full bg-gradient-to-br blur-[110px] mix-blend-screen transition-colors duration-700 ${palette.ribbon1}`}
      />
      <div
        className={`animate-aurora-2 absolute top-1/4 -right-32 h-[42rem] w-[42rem] rounded-full bg-gradient-to-tr blur-[120px] mix-blend-screen transition-colors duration-700 ${palette.ribbon2}`}
      />
      <div
        className={`animate-aurora-3 absolute -bottom-40 left-1/4 h-[38rem] w-[46rem] rounded-full bg-gradient-to-r blur-[120px] mix-blend-screen transition-colors duration-700 ${palette.ribbon3}`}
      />
      <div
        className={`animate-aurora-2 absolute top-2/3 -left-24 h-[30rem] w-[36rem] rounded-full bg-gradient-to-tr blur-[100px] mix-blend-screen transition-colors duration-700 ${palette.ribbon4}`}
      />

      {/* Subtle Tech Grid & Radial Vignette */}
      <div className="bg-tech-grid-dark absolute inset-0 opacity-90 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_90%)]" />

      {/* Fine Ambient Grain Texture */}
      <div className="bg-grain-overlay absolute inset-0 opacity-35" />

      {/* Twinkling Ambient Nodes */}
      {SPARKLE_NODES.map((node) => (
        <span
          key={node.id}
          className={`animate-twinkle absolute rounded-full bg-white/80 shadow-[0_0_10px_rgba(255,255,255,0.75)] ${node.size}`}
          style={{
            top: node.top,
            left: node.left,
            animationDelay: node.delay,
          }}
        />
      ))}

      {/* Interactive Mouse Spotlight Glow */}
      <div
        ref={spotlightRef}
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          '--mx': '50vw',
          '--my': '28vh',
          background: `radial-gradient(620px circle at var(--mx) var(--my), ${palette.spotlight}, transparent 68%)`,
        }}
      />
    </div>
  )
}

export default InteractiveBackground
