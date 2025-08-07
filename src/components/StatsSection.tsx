'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function StatsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement[]>([])

  const stats = [
    {
      number: 5000,
      suffix: '+',
      label: 'выпускников'
    },
    {
      number: 15,
      suffix: '+',
      label: 'менторов'
    },
    {
      number: 4,
      suffix: '+',
      label: 'года опыта'
    }
  ]

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate each stat card on scroll
      statsRef.current.forEach((stat, index) => {
        if (!stat) return

        // Card entrance animation
        gsap.fromTo(stat,
          {
            opacity: 0,
            y: 50,
            scale: 0.8
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            delay: index * 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: stat,
              start: 'top 80%',
              end: 'bottom 20%',
              toggleActions: 'play none none reverse'
            }
          }
        )

        // Number counter animation
        const numberElement = stat.querySelector('.stat-number')
        if (numberElement) {
          const obj = { value: 0 }
          gsap.to(obj, {
            value: stats[index].number,
            duration: 2,
            delay: index * 0.2 + 0.5,
            ease: 'power2.out',
            onUpdate: function() {
              numberElement.textContent = Math.round(obj.value).toString()
            },
            scrollTrigger: {
              trigger: stat,
              start: 'top 80%',
              toggleActions: 'play none none reverse'
            }
          })
        }
      })

      // Background animation on scroll
      gsap.to(sectionRef.current, {
        backgroundPosition: '50% 100%',
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="section-padding bg-gradient-to-b from-black via-gray-900 to-black relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <div
              key={index}
              ref={(el) => {
                if (el) statsRef.current[index] = el
              }}
              className="text-center group"
            >
              <div className="relative p-8 md:p-12 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:border-primary/50 transition-all duration-300 card-hover">
                {/* Glowing border effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-primary/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="relative z-10">
                  {/* Number */}
                  <div className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-2">
                    <span className="stat-number">0</span>
                    <span className="gradient-text">{stat.suffix}</span>
                  </div>

                  {/* Label */}
                  <p className="text-lg md:text-xl text-white/80 font-medium">
                    {stat.label}
                  </p>
                </div>

                {/* Decorative elements */}
                <div className="absolute top-4 right-4 w-2 h-2 bg-primary rounded-full opacity-60"></div>
                <div className="absolute bottom-4 left-4 w-1 h-1 bg-white rounded-full opacity-40"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Section title overlay */}
        <div className="absolute top-8 left-1/2 transform -translate-x-1/2">
          <div className="text-6xl md:text-8xl font-black text-white/5 select-none">
            STATS
          </div>
        </div>
      </div>
    </section>
  )
}
