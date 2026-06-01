import { useRef, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Play } from 'lucide-react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ParticleIntro from './ParticleIntro'
import './Hero.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const SHOWREEL_URL = 'https://www.youtube.com/watch?v=bLgjHzZNEuM'
const YOUTUBE_EMBED = 'https://www.youtube.com/embed/bLgjHzZNEuM?autoplay=1&mute=1&loop=1&playlist=bLgjHzZNEuM&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&playsinline=1&disablekb=1&fs=0'

function ParticleBtn({ href, target = '_blank', children, className = '' }) {
  const [particles, setParticles] = useState([])
  const btnRef = useRef(null)

  const handleMouseMove = useCallback((e) => {
    const rect = btnRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const id = Date.now() + Math.random()
    const angle = Math.random() * 360
    const size = Math.random() * 7 + 3
    const dist = Math.random() * 60 + 30
    setParticles(prev => [...prev.slice(-25), { id, x, y, angle, size, dist }])
    setTimeout(() => setParticles(prev => prev.filter(p => p.id !== id)), 900)
  }, [])

  return (
    <a
      ref={btnRef}
      href={href}
      target={target}
      rel="noopener noreferrer"
      className={`particle-btn ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setParticles([])}
    >
      {particles.map(p => (
        <span
          key={p.id}
          className="showreel-particle"
          style={{
            left: p.x, top: p.y,
            width: p.size, height: p.size,
            '--angle': `${p.angle}deg`,
            '--dist': `${p.dist}px`,
          }}
        />
      ))}
      <span className="particle-btn__sweep" />
      {children}
    </a>
  )
}

export default function Hero() {
  const containerRef = useRef(null)
  const videoRef = useRef(null)
  const [introFinished, setIntroFinished] = useState(false)

  useGSAP(() => {
    // Scroll parallax effect
    gsap.to(videoRef.current, {
      yPercent: 30,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    })
  }, { scope: containerRef })

  return (
    <section className="hero" ref={containerRef}>
      {!introFinished && <ParticleIntro onComplete={() => setIntroFinished(true)} />}
      
      <div className="hero__video-wrap" ref={videoRef}>
        <iframe
          src={YOUTUBE_EMBED}
          className="hero__video-iframe"
          allow="autoplay; encrypted-media"
          allowFullScreen={false}
          title="Mango Films Showreel Background"
          frameBorder="0"
        />
        <div className="hero__video-overlay" />
        <div className="hero__video-gradient" />
      </div>

      <div className="hero__bottom-container">
        {/* Button pinned to bottom */}
        <motion.div
          className="hero__btn-wrapper"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: introFinished ? 1 : 0, y: introFinished ? 0 : 20 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <ParticleBtn href={SHOWREEL_URL} className="showreel-btn">
            <Play size={18} className="showreel-btn__icon" />
            <span className="showreel-btn__text">Watch Showreel</span>
          </ParticleBtn>
        </motion.div>

        <motion.div 
          className="hero__scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: introFinished ? 0.4 : 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          <span className="text-label-sm">Scroll</span>
          <div 
            className="hero__scroll-line"
            style={{ height: "64px", backgroundPosition: "0% 0px" }}
          />
        </motion.div>
      </div>
    </section>
  )
}
