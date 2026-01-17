import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const prefersReducedMotion = () => {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export const initHeroAnimations = (container: HTMLElement) => {
  if (prefersReducedMotion()) {
    gsap.set(container, { opacity: 1 })
    return
  }

  const headline = container.querySelector('h1')
  const subheading = container.querySelector('p')
  const buttons = container.querySelectorAll('button')
  const accentWords = container.querySelectorAll('.accent-word')
  const underline = container.querySelector('.underline')

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

  // Split headline into lines
  if (headline) {
    const lines = headline.querySelectorAll('.line')
    lines.forEach((line, i) => {
      tl.fromTo(
        line,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 },
        i * 0.12
      )
    })
  }

  // Animate accent words with scale and glow
  if (accentWords.length > 0) {
    tl.fromTo(
      accentWords,
      { opacity: 0, scale: 0.9 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.6,
        stagger: 0.1,
        onComplete: () => {
          gsap.to(accentWords, {
            textShadow: '0 0 20px rgba(255, 47, 146, 0.4)',
            duration: 0.3,
            yoyo: true,
            repeat: 1,
          })
        },
      },
      '-=0.3'
    )
  }

  // Animate underline
  if (underline) {
    tl.fromTo(
      underline,
      { width: 0 },
      { width: '100%', duration: 0.8, ease: 'expo.out' },
      '-=0.4'
    )
  }

  // Animate subheading
  if (subheading) {
    tl.fromTo(
      subheading,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6 },
      '-=0.5'
    )
  }

  // Animate buttons
  if (buttons.length > 0) {
    tl.fromTo(
      buttons,
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 0.5, stagger: 0.1 },
      '-=0.3'
    )
  }
}

export const initServicesAnimations = (container: HTMLElement) => {
  if (prefersReducedMotion()) {
    gsap.set(container.querySelectorAll('.service-card'), { opacity: 1 })
    return () => {}
  }

  const cards = container.querySelectorAll('.service-card')
  const hoverHandlers: Array<{ card: Element; enter: () => void; leave: () => void }> = []

  cards.forEach((card, index) => {
    const icon = card.querySelector('.service-icon')
    const title = card.querySelector('h3')
    const direction = index % 2 === 0 ? -40 : 40

    gsap.set(card, { opacity: 0, x: direction, scale: 0.96 })

    const handleEnter = () => {
      gsap.to(card, {
        y: -4,
        scale: 1.02,
        duration: 0.3,
        ease: 'power2.out',
      })
      if (icon) {
        gsap.to(icon, { rotation: 8, duration: 0.3, ease: 'power2.out' })
      }
    }

    const handleLeave = () => {
      gsap.to(card, {
        y: 0,
        scale: 1,
        duration: 0.3,
        ease: 'power2.out',
      })
      if (icon) {
        gsap.to(icon, { rotation: 0, duration: 0.3, ease: 'power2.out' })
      }
    }

    hoverHandlers.push({ card, enter: handleEnter, leave: handleLeave })

    ScrollTrigger.create({
      trigger: card,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

        tl.to(card, {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 0.6,
        })

        if (icon) {
          tl.fromTo(
            icon,
            { opacity: 0, rotation: -5 },
            { opacity: 1, rotation: 0, duration: 0.4 },
            '-=0.4'
          )
        }

        if (title) {
          tl.fromTo(
            title,
            { opacity: 0, y: 10 },
            { opacity: 1, y: 0, duration: 0.4 },
            '-=0.3'
          )
        }

        // Add hover animations after card is visible
        card.addEventListener('mouseenter', handleEnter)
        card.addEventListener('mouseleave', handleLeave)
      },
    })
  })

  return () => {
    hoverHandlers.forEach(({ card, enter, leave }) => {
      card.removeEventListener('mouseenter', enter)
      card.removeEventListener('mouseleave', leave)
    })
  }
}

export const initProcessAnimations = (container: HTMLElement) => {
  if (prefersReducedMotion()) {
    gsap.set(container.querySelectorAll('.process-step'), { opacity: 1 })
    return
  }

  const steps = container.querySelectorAll('.process-step')
  const dividers = container.querySelectorAll('.process-divider')
  const section = container.closest('section')

  if (!section) return

  // Create a master timeline for scroll-driven animation
  const masterTl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1,
      pin: false,
    },
  })

  steps.forEach((step, index) => {
    const stepIcon = step.querySelector('svg')
    const stepNumber = step.querySelector('.text-muted-text')
    const stepTitle = step.querySelector('h3')

    gsap.set(step, { opacity: 0.3, y: 30, scale: 0.96 })
    if (stepIcon) gsap.set(stepIcon, { opacity: 0.5, scale: 0.8 })
    if (stepTitle) gsap.set(stepTitle, { opacity: 0.5 })

    // Calculate progress points for each step
    const progressStart = index * 0.25
    const progressEnd = progressStart + 0.25

    // Animate step activation
    masterTl.to(
      step,
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.3,
        ease: 'power2.out',
      },
      progressStart
    )

    if (stepIcon) {
      masterTl.to(
        stepIcon,
        {
          opacity: 1,
          scale: 1,
          duration: 0.3,
          ease: 'power2.out',
        },
        progressStart
      )
    }

    if (stepTitle) {
      masterTl.to(
        stepTitle,
        {
          opacity: 1,
          duration: 0.3,
        },
        progressStart
      )
    }

    // Animate divider
    if (dividers[index]) {
      masterTl.fromTo(
        dividers[index],
        { scaleY: 0, transformOrigin: 'top' },
        {
          scaleY: 1,
          duration: 0.2,
          ease: 'power2.out',
        },
        progressStart + 0.1
      )
    }

    // Also add individual scroll triggers for fallback
    ScrollTrigger.create({
      trigger: step,
      start: 'top 60%',
      once: true,
      onEnter: () => {
        gsap.to(step, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          ease: 'expo.out',
        })
        if (stepIcon) {
          gsap.to(stepIcon, { opacity: 1, scale: 1, duration: 0.4 })
        }
        if (stepTitle) {
          gsap.to(stepTitle, { opacity: 1, duration: 0.4 })
        }
      },
    })
  })
}

export const initWorkAnimations = (container: HTMLElement) => {
  if (prefersReducedMotion()) {
    gsap.set(container.querySelectorAll('.work-card'), { opacity: 1 })
    return () => {}
  }

  const cards = container.querySelectorAll('.work-card')
  const hoverHandlers: Array<{ card: Element; enter: () => void; leave: () => void }> = []

  cards.forEach((card) => {
    const image = card.querySelector('.work-image')
    const text = card.querySelector('.work-text')

    gsap.set(card, { opacity: 0 })
    if (image) gsap.set(image, { scale: 1.1, clipPath: 'inset(0% 100% 0% 0%)' })
    if (text) gsap.set(text, { opacity: 0, y: 20 })

    const handleEnter = () => {
      if (image && text) {
        gsap.to(image, { y: -10, duration: 0.4, ease: 'power2.out' })
        gsap.to(text, { y: 5, duration: 0.4, ease: 'power2.out' })
      }
    }

    const handleLeave = () => {
      if (image && text) {
        gsap.to(image, { y: 0, duration: 0.4, ease: 'power2.out' })
        gsap.to(text, { y: 0, duration: 0.4, ease: 'power2.out' })
      }
    }

    hoverHandlers.push({ card, enter: handleEnter, leave: handleLeave })

    ScrollTrigger.create({
      trigger: card,
      start: 'top 75%',
      once: true,
      onEnter: () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

        if (image) {
          tl.to(image, {
            scale: 1,
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 0.8,
          })
        }

        if (text) {
          tl.to(text, { opacity: 1, y: 0, duration: 0.5 }, '-=0.4')
        }

        // Add hover parallax after card is visible
        card.addEventListener('mouseenter', handleEnter)
        card.addEventListener('mouseleave', handleLeave)
      },
    })
  })

  return () => {
    hoverHandlers.forEach(({ card, enter, leave }) => {
      card.removeEventListener('mouseenter', enter)
      card.removeEventListener('mouseleave', leave)
    })
  }
}

export const initAboutAnimation = (container: HTMLElement) => {
  if (prefersReducedMotion()) {
    gsap.set(container, { opacity: 1 })
    return
  }

  gsap.set(container, { opacity: 0, y: 30 })

  ScrollTrigger.create({
    trigger: container,
    start: 'top 75%',
    once: true,
    onEnter: () => {
      gsap.to(container, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
      })
    },
  })
}

export const initCTAAnimation = (container: HTMLElement) => {
  if (prefersReducedMotion()) {
    gsap.set(container, { opacity: 1 })
    return
  }

  const heading = container.querySelector('h2')
  const button = container.querySelector('button')

  gsap.set(heading, { opacity: 0, y: 30 })
  gsap.set(button, { opacity: 0, scale: 0.9 })

  ScrollTrigger.create({
    trigger: container,
    start: 'top 70%',
    once: true,
    onEnter: () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.to(heading, {
        opacity: 1,
        y: 0,
        duration: 0.8,
      })

      tl.to(
        button,
        {
          opacity: 1,
          scale: 1,
          duration: 0.5,
          onComplete: () => {
            gsap.to(button, {
              scale: 1.05,
              duration: 0.3,
              yoyo: true,
              repeat: 1,
              ease: 'power2.inOut',
            })
          },
        },
        '-=0.3'
      )
    },
  })
}

export const initButtonHover = (button: HTMLElement) => {
  if (prefersReducedMotion()) return

  button.addEventListener('mouseenter', () => {
    gsap.to(button, {
      scale: 1.02,
      y: -2,
      boxShadow: '0 8px 24px rgba(255, 47, 146, 0.2)',
      duration: 0.3,
      ease: 'power2.out',
    })
  })

  button.addEventListener('mouseleave', () => {
    gsap.to(button, {
      scale: 1,
      y: 0,
      boxShadow: '0 0 0 rgba(255, 47, 146, 0)',
      duration: 0.3,
      ease: 'power2.out',
    })
  })
}
