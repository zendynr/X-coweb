import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Button from './Button'
import { initHeroAnimations, prefersReducedMotion } from '../utils/animations'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const brandOuterRef = useRef<HTMLDivElement>(null)
  const brandInnerRef = useRef<HTMLDivElement>(null)
  const headerRef = useRef<HTMLElement>(null)
  const parallaxTriggerRef = useRef<ScrollTrigger | null>(null)

  useEffect(() => {
    if (containerRef.current) {
      initHeroAnimations(containerRef.current)
    }

    // Animate X&Co brand on load with 3D tilt effect + parallax scroll
    if (brandOuterRef.current && brandInnerRef.current && !prefersReducedMotion()) {
      const brandOuter = brandOuterRef.current
      const brandInner = brandInnerRef.current

      // Initial fade-in animation
      gsap.set(brandOuter, { opacity: 0, scale: 0.8 })
      gsap.set(brandInner, { opacity: 0 })
      
      gsap.to(brandOuter, {
        opacity: 1,
        scale: 1,
        duration: 1.2,
        ease: 'power3.out',
        delay: 0.2,
      })

      gsap.to(brandInner, {
        opacity: 1,
        duration: 1.2,
        ease: 'power3.out',
        delay: 0.4,
      })

      // Set up 3D perspective
      gsap.set(headerRef.current, { perspective: 650 })

      // Create quickTo functions for smooth animations (3D tilt)
      const outerRX = gsap.quickTo(brandOuter, "rotationX", { ease: "power3" })
      const outerRY = gsap.quickTo(brandOuter, "rotationY", { ease: "power3" })
      const innerX = gsap.quickTo(brandInner, "x", { ease: "power3" })
      const innerY = gsap.quickTo(brandInner, "y", { ease: "power3" })

      // Store parallax Y position (will be updated by ScrollTrigger)
      let scrollParallaxY = 0
      let mouseY = 0
      let isMouseOver = false

      // Pointer move handler (3D tilt effect)
      const handlePointerMove = (e: PointerEvent) => {
        if (!headerRef.current) return
        
        isMouseOver = true
        const rect = headerRef.current.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        const width = rect.width
        const height = rect.height

        // 3D rotation for outer container
        outerRX(gsap.utils.interpolate(15, -15, y / height))
        outerRY(gsap.utils.interpolate(-15, 15, x / width))
        
        // Parallax movement for inner element (mouse)
        mouseY = gsap.utils.interpolate(-30, 30, y / height)
        innerX(gsap.utils.interpolate(-30, 30, x / width))
        // Combine scroll parallax with mouse parallax
        innerY(scrollParallaxY + mouseY)
      }

      // Pointer leave handler - reset mouse effects (but keep scroll parallax)
      const handlePointerLeave = () => {
        isMouseOver = false
        outerRX(0)
        outerRY(0)
        innerX(0)
        // Reset to scroll parallax position only
        innerY(scrollParallaxY)
        mouseY = 0
      }

      // Parallax scroll effect - moves slower than page scroll
      if (headerRef.current) {
        parallaxTriggerRef.current = ScrollTrigger.create({
          trigger: headerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
          onUpdate: (self) => {
            const progress = self.progress
            // Move brand up as user scrolls down (parallax effect)
            scrollParallaxY = progress * -400
            // Update outer container Y position (scroll parallax)
            gsap.set(brandOuter, { y: scrollParallaxY })
            // Update inner Y: combine scroll parallax with mouse parallax if mouse is over
            innerY(scrollParallaxY + mouseY)
          },
        })

        // Add event listeners for 3D tilt
        headerRef.current.addEventListener('pointermove', handlePointerMove)
        headerRef.current.addEventListener('pointerleave', handlePointerLeave)
      }

      // Cleanup
      return () => {
        if (parallaxTriggerRef.current) {
          parallaxTriggerRef.current.kill()
          parallaxTriggerRef.current = null
        }
        if (headerRef.current) {
          headerRef.current.removeEventListener('pointermove', handlePointerMove)
          headerRef.current.removeEventListener('pointerleave', handlePointerLeave)
        }
      }
    } else if (brandOuterRef.current && brandInnerRef.current) {
      // For reduced motion, just show it
      gsap.set(brandOuterRef.current, { opacity: 1 })
      gsap.set(brandInnerRef.current, { opacity: 1 })
    }
  }, [])

  return (
    <header ref={headerRef} className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden" id="hero-section">
      {/* Large X&Co Brand with 3D Tilt Effect */}
      <div className="absolute inset-0 flex items-center justify-center z-0">
        <div
          ref={brandOuterRef}
          className="w-[50%] h-[50%] flex items-center justify-center pointer-events-none"
          style={{
            background: 'radial-gradient(89.08% 84.62% at 16.54% 78.46%, rgba(255, 47, 146, 0.1) 0%, rgba(255, 47, 146, 0.05) 39.58%, rgba(255, 47, 146, 0.02) 77.6%, transparent 100%)',
            borderRadius: '3rem',
            transformStyle: 'preserve-3d',
          }}
        >
          <div
            ref={brandInnerRef}
            className="font-heading text-[12rem] sm:text-[18rem] lg:text-[22rem] font-bold text-muted-text select-none pointer-events-none"
            style={{ opacity: 0.8, transformStyle: 'preserve-3d' }}
          >
            X&Co
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div ref={containerRef} className="max-w-4xl mx-auto text-center relative z-10">
        <h1 className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
          <span className="line inline-block">We design & build</span>{' '}
          <span className="relative inline-block accent-word">
            <span className="line inline-block">digital products</span>
            <span className="underline absolute bottom-0 left-0 h-1 bg-primary-accent" />
          </span>{' '}
          <span className="line inline-block">that perform.</span>
        </h1>
        
        <p className="text-xl sm:text-2xl text-muted-text mb-12 font-light">
          Apps. Websites. Digital marketing. Visual identity.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button variant="primary">Start a Project</Button>
          <Button variant="secondary">View Work</Button>
        </div>
      </div>
    </header>
  )
}
