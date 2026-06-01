import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function ParticleIntro({ onComplete }) {
  const canvasRef = useRef(null)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    // Fade out after 4 seconds to allow the background video to play the first 4 seconds
    const timer = setTimeout(() => {
      setIsVisible(false)
      if (onComplete) setTimeout(onComplete, 1000) // Call onComplete after fade out
    }, 4000)

    return () => clearTimeout(timer)
  }, [onComplete])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    let animationFrameId
    let particlesArray = []

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    let mouse = {
      x: null,
      y: null,
      radius: 120
    }

    const handleMouseMove = (event) => {
      mouse.x = event.x
      mouse.y = event.y
    }
    window.addEventListener('mousemove', handleMouseMove)

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      init() // Re-init particles on resize
    }
    window.addEventListener('resize', handleResize)

    class Particle {
      constructor(x, y, color) {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.baseX = x
        this.baseY = y
        this.size = Math.random() * 2 + 1
        this.color = color
        this.density = (Math.random() * 30) + 1
        this.friction = 0.9
        this.ease = 0.05
      }

      draw() {
        ctx.fillStyle = this.color
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.closePath()
        ctx.fill()
      }

      update() {
        let dx = mouse.x - this.x
        let dy = mouse.y - this.y
        let distance = Math.sqrt(dx * dx + dy * dy)
        let forceDirectionX = dx / distance
        let forceDirectionY = dy / distance
        let maxDistance = mouse.radius
        let force = (maxDistance - distance) / maxDistance
        let directionX = forceDirectionX * force * this.density
        let directionY = forceDirectionY * force * this.density

        if (distance < mouse.radius) {
          this.x -= directionX * 3
          this.y -= directionY * 3
        } else {
          if (this.x !== this.baseX) {
            let dx = this.x - this.baseX
            this.x -= dx * this.ease
          }
          if (this.y !== this.baseY) {
            let dy = this.y - this.baseY
            this.y -= dy * this.ease
          }
        }
      }
    }

    const init = () => {
      particlesArray = []
      const image = new Image()
      image.crossOrigin = 'Anonymous'
      // Using the logo from public folder
      image.src = '/logo-mango.png'
      
      image.onload = () => {
        // Draw image to canvas to get pixel data
        const imgWidth = Math.min(canvas.width * 0.5, image.width)
        const imgHeight = (imgWidth / image.width) * image.height
        const startX = (canvas.width - imgWidth) / 2
        const startY = (canvas.height - imgHeight) / 2

        ctx.clearRect(0, 0, canvas.width, canvas.height)
        ctx.drawImage(image, startX, startY, imgWidth, imgHeight)

        const textCoordinates = ctx.getImageData(0, 0, canvas.width, canvas.height)
        ctx.clearRect(0, 0, canvas.width, canvas.height)

        // Create particles based on pixel alpha
        // Step determines particle density (higher = fewer particles, better performance)
        const step = window.innerWidth < 768 ? 6 : 4
        
        for (let y = 0, y2 = textCoordinates.height; y < y2; y += step) {
          for (let x = 0, x2 = textCoordinates.width; x < x2; x += step) {
            // Check alpha channel (4th value in rgba array)
            const index = (y * 4 * textCoordinates.width) + (x * 4) + 3
            if (textCoordinates.data[index] > 128) {
              // Extract color (optional, but logo-mango.png is mostly white)
              const r = textCoordinates.data[index - 3]
              const g = textCoordinates.data[index - 2]
              const b = textCoordinates.data[index - 1]
              let color = `rgb(${r},${g},${b})`
              
              // If the logo is purely white, we might want to tint some particles to brand colors
              if (r > 200 && g > 200 && b > 200 && Math.random() > 0.8) {
                 color = '#ff5546' // Mango primary red accent
              }

              let positionX = x
              let positionY = y
              particlesArray.push(new Particle(positionX, positionY, color))
            }
          }
        }
      }
    }

    init()

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].draw()
        particlesArray[i].update()
      }
      animationFrameId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 50,
            background: '#000',
            overflow: 'hidden',
            pointerEvents: 'auto'
          }}
        >
          <canvas 
            ref={canvasRef} 
            style={{ 
              display: 'block',
              width: '100%',
              height: '100%'
            }} 
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
