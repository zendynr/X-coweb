import { useEffect, useRef } from 'react'
import Button from './Button'
import { initCTAAnimation } from '../utils/animations'

export default function CTA() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (containerRef.current) {
      initCTAAnimation(containerRef.current)
    }
  }, [])

  return (
    <section className="py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <div ref={containerRef}>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold mb-12">
            Let's build something impactful.
          </h2>
          <Button variant="primary" className="text-lg px-12 py-4">
            Start a Project
          </Button>
        </div>
      </div>
    </section>
  )
}
