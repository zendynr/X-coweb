import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { initProcessAnimations } from '../utils/animations'

gsap.registerPlugin(ScrollTrigger)

const DiscoverIcon = () => (
  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
)

const DesignIcon = () => (
  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
  </svg>
)

const BuildIcon = () => (
  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
)

const LaunchIcon = () => (
  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
)

const steps = [
  { number: '01', title: 'Discover', icon: <DiscoverIcon /> },
  { number: '02', title: 'Design', icon: <DesignIcon /> },
  { number: '03', title: 'Build', icon: <BuildIcon /> },
  { number: '04', title: 'Launch', icon: <LaunchIcon /> },
]

export default function Process() {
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
      initProcessAnimations(containerRef.current)
    }
  }, [])

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2
          ref={headingRef}
          className="text-4xl sm:text-5xl font-heading font-bold mb-16 text-center"
        >
          Our Process
        </h2>
        
        <div ref={containerRef} className="flex flex-col lg:flex-row gap-0">
          {steps.map((step, index) => (
            <div key={index} className="flex-1 flex flex-col lg:flex-row items-center lg:items-start">
              <div className="process-step flex-1 p-8 lg:p-12 text-center lg:text-left">
                <div className="text-primary-accent mb-4 flex justify-center lg:justify-start">{step.icon}</div>
                <div className="text-muted-text text-sm mb-2 font-mono">{step.number}</div>
                <h3 className="text-2xl font-heading font-semibold text-primary-text">
                  {step.title}
                </h3>
              </div>
              {index < steps.length - 1 && (
                <>
                  <div className="process-divider hidden lg:block w-px h-24 bg-divider self-center" />
                  <div className="process-divider lg:hidden w-24 h-px bg-divider my-4" />
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
