import { useEffect, useRef } from 'react'
import { initAboutAnimation } from '../utils/animations'

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (containerRef.current) {
      initAboutAnimation(containerRef.current)
    }
  }, [])

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div ref={containerRef} className="text-center">
          <h2 className="text-4xl sm:text-5xl font-heading font-bold mb-8">
            About X&Co
          </h2>
          <div className="space-y-4 text-lg text-muted-text leading-relaxed">
            <p>
              X&Co is a small digital studio focused on creating modern, high-performance digital experiences.
            </p>
            <p>
              We combine clean design with reliable technology to help brands stand out and scale online.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
