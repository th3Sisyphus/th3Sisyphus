import React, { useState, useEffect, useRef, useCallback } from 'react'
import Lenis from 'lenis'
import Overlay from './components/Overlay'
import Cursor from './components/Cursor'

export default function App() {
  const [gemCount, setGemCount] = useState(1450)
  const lenisRef = useRef(null)

  // Mining strike triggers +10 gems
  const handleMineStrike = useCallback(() => {
    setGemCount((prev) => prev + 10)
  }, [])

  // Smooth inertial scrolling via Lenis
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
    })
    lenisRef.current = lenis

    let rafId = null
    const raf = (time) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  return (
    <div className="relative min-h-screen kr-map-canvas text-[#2b1c11]">
      {/* Interactive Pickaxe Cursor & Debris Particles */}
      <Cursor onMineStrike={handleMineStrike} />

      {/* 2D Parchment & Fantasy Map Experience */}
      <Overlay gemCount={gemCount} onMineBlock={handleMineStrike} />
    </div>
  )
}
