import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { initWorkAnimations } from '../utils/animations'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  { name: 'Project Alpha', type: 'Web Development' },
  { name: 'Project Beta', type: 'App Development' },
  { name: 'Project Gamma', type: 'Digital Marketing' },
  { name: 'Project Delta', type: 'Graphic Design' },
  { name: 'Project Epsilon', type: 'Web Development' },
  { name: 'Project Zeta', type: 'App Development' },
]

export default function FeaturedWork() {
  const containerRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (headingRef.current) {
      gsap.fromTo(
        headingRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      )
    }

    if (containerRef.current) {
      const cleanup = initWorkAnimations(containerRef.current)
      return cleanup
    }
  }, [])

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2
          ref={headingRef}
          className="text-4xl sm:text-5xl font-heading font-bold mb-16 text-center"
        >
          Featured Work
        </h2>
        
        <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="work-card border border-divider rounded-sm overflow-hidden group cursor-pointer relative"
            >
              <div className="work-image aspect-video bg-divider flex items-center justify-center">
                <div className="text-muted-text text-sm">Project Image</div>
              </div>
              <div className="work-text p-6 border-t border-divider group-hover:border-primary-accent transition-colors duration-200">
                <h3 className="text-xl font-heading font-semibold text-primary-text mb-2 group-hover:text-primary-accent transition-colors duration-200">
                  {project.name}
                </h3>
                <p className="text-muted-text text-sm">{project.type}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
