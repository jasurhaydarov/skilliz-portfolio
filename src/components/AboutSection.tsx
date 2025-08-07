'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Button } from '@/components/ui/button'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<HTMLDivElement[]>([])

  const contentCards = [
    {
      id: 1,
      title: 'Дизайн',
      subtitle: '#Лайфхаки',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      size: 'large'
    },
    {
      id: 2,
      title: '#Мода: Тренды',
      subtitle: 'Стиль',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      size: 'small'
    },
    {
      id: 3,
      title: 'Новости',
      subtitle: 'INSTAGRAM',
      image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      size: 'small'
    }
  ]

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section title animation
      gsap.fromTo('.about-title',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-title',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      )

      // Cards staggered animation
      gsap.fromTo(cardsRef.current,
        {
          opacity: 0,
          y: 100,
          scale: 0.8
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      )

      // Individual card hover animations
      cardsRef.current.forEach((card) => {
        if (!card) return

        const handleMouseEnter = () => {
          gsap.to(card, {
            y: -10,
            scale: 1.05,
            duration: 0.3,
            ease: 'power2.out'
          })
        }

        const handleMouseLeave = () => {
          gsap.to(card, {
            y: 0,
            scale: 1,
            duration: 0.3,
            ease: 'power2.out'
          })
        }

        card.addEventListener('mouseenter', handleMouseEnter)
        card.addEventListener('mouseleave', handleMouseLeave)

        return () => {
          card.removeEventListener('mouseenter', handleMouseEnter)
          card.removeEventListener('mouseleave', handleMouseLeave)
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="section-padding bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/6 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/6 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="about-title text-4xl md:text-5xl lg:text-6xl font-black text-white mb-8">
            О полезном
          </h2>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Large Card - Design Tips */}
          <div
            ref={(el) => {
              if (el) cardsRef.current[0] = el
            }}
            className="md:col-span-2 lg:col-span-1 lg:row-span-2 group cursor-pointer"
          >
            <div className="relative h-96 lg:h-full bg-gradient-to-br from-orange-500/20 to-yellow-500/20 rounded-3xl overflow-hidden border border-white/10 hover:border-orange-500/50 transition-all duration-500">
              <img
                src={contentCards[0].image}
                alt={contentCards[0].title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

              {/* Content */}
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-2xl md:text-3xl font-black text-white mb-2">
                  {contentCards[0].title}
                </h3>
                <p className="text-lg gradient-text font-semibold">
                  {contentCards[0].subtitle}
                </p>
                <Button
                  size="sm"
                  className="mt-4 bg-white/20 backdrop-blur-sm text-white border-white/30 hover:bg-white hover:text-black transition-all duration-300"
                  variant="outline"
                >
                  Посмотреть
                </Button>
              </div>
            </div>
          </div>

          {/* Fashion Trends Card */}
          <div
            ref={(el) => {
              if (el) cardsRef.current[1] = el
            }}
            className="group cursor-pointer"
          >
            <div className="relative h-64 bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-3xl overflow-hidden border border-white/10 hover:border-pink-500/50 transition-all duration-500">
              <img
                src={contentCards[1].image}
                alt={contentCards[1].title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

              {/* Content */}
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-xl font-black text-white mb-1">
                  {contentCards[1].title}
                </h3>
                <p className="text-sm gradient-text font-semibold">
                  {contentCards[1].subtitle}
                </p>
                <Button
                  size="sm"
                  className="mt-3 bg-primary text-white hover:bg-primary/80 transition-all duration-300"
                >
                  Посмотреть
                </Button>
              </div>
            </div>
          </div>

          {/* Instagram News Card */}
          <div
            ref={(el) => {
              if (el) cardsRef.current[2] = el
            }}
            className="group cursor-pointer"
          >
            <div className="relative h-64 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-3xl overflow-hidden border border-white/10 hover:border-purple-500/50 transition-all duration-500">
              <img
                src={contentCards[2].image}
                alt={contentCards[2].title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

              {/* Content */}
              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-xl font-black text-white mb-1">
                  {contentCards[2].title}
                </h3>
                <p className="text-sm gradient-text font-semibold">
                  {contentCards[2].subtitle}
                </p>
                <Button
                  size="sm"
                  className="mt-3 bg-primary text-white hover:bg-primary/80 transition-all duration-300"
                >
                  Посмотреть
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-12 max-w-4xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Не знаешь, что выбрать?
            </h3>
            <p className="text-lg md:text-xl text-white/80 mb-8">
              Подберём курс и ответим на любой вопрос
            </p>
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/80 text-white px-8 py-3 text-lg font-semibold"
            >
              Заказать звонок
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
