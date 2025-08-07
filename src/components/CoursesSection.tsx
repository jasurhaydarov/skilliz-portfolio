'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function CoursesSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const coursesRef = useRef<HTMLDivElement[]>([])

  const courses = [
    {
      id: 1,
      title: 'SMD - Motion Design',
      description: 'Освойте курс Motion-дизайна и работу в After Effects. Освойте навыки дизайна, анимации и пост-продакшна за 3 месяца.',
      instructor: 'Артур',
      duration: '3 месяца',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      status: 'Хит продаж',
      isOpen: true,
      category: 'Motion Design'
    },
    {
      id: 2,
      title: 'DIGITAL ART',
      description: 'Цифровое искусство в теории и практике. Основы DIGITAL-права рисования.',
      instructor: 'Часлав',
      duration: '1 месяц',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      status: 'Скоро',
      isOpen: false,
      category: 'Digital Art'
    },
    {
      id: 3,
      title: 'UX/UI - Design',
      description: 'Научись создавать дизайны интерфейсов сайтов и мобильных приложений.',
      instructor: 'Урмат',
      duration: '1 месяц',
      image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
      status: 'Скоро',
      isOpen: false,
      category: 'UX/UI Design'
    }
  ]

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section title animation
      gsap.fromTo('.courses-title',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.courses-title',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      )

      // Course cards animation
      coursesRef.current.forEach((course, index) => {
        if (!course) return

        gsap.fromTo(course,
          {
            opacity: 0,
            y: 80,
            rotationX: 45
          },
          {
            opacity: 1,
            y: 0,
            rotationX: 0,
            duration: 1,
            delay: index * 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: course,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          }
        )

        // Hover animation
        const handleMouseEnter = () => {
          gsap.to(course, {
            scale: 1.05,
            rotationY: 5,
            duration: 0.3,
            ease: 'power2.out'
          })
        }

        const handleMouseLeave = () => {
          gsap.to(course, {
            scale: 1,
            rotationY: 0,
            duration: 0.3,
            ease: 'power2.out'
          })
        }

        course.addEventListener('mouseenter', handleMouseEnter)
        course.addEventListener('mouseleave', handleMouseLeave)

        return () => {
          course.removeEventListener('mouseenter', handleMouseEnter)
          course.removeEventListener('mouseleave', handleMouseLeave)
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="section-padding bg-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="courses-title text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
            Онлайн-курсы
          </h2>

          {/* Category tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Button variant="outline" className="border-primary text-primary bg-primary/10">
              Дизайн
            </Button>
            <Button variant="ghost" className="text-white/60 hover:text-white">
              Маркетинг
            </Button>
            <Button variant="ghost" className="text-white/60 hover:text-white">
              Веб-разработка
            </Button>
          </div>
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {courses.map((course, index) => (
            <div
              key={course.id}
              ref={(el) => {
                if (el) coursesRef.current[index] = el
              }}
              className="group perspective-1000"
            >
              <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden hover:border-primary/50 transition-all duration-500 card-hover">
                {/* Course Image & Instructor */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.instructor}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  {/* Status Badge */}
                  <div className="absolute top-4 right-4">
                    <Badge
                      variant={course.status === 'Хит продаж' ? 'default' : 'secondary'}
                      className={`${
                        course.status === 'Хит продаж'
                          ? 'bg-primary text-white'
                          : 'bg-gray-600 text-white'
                      } px-3 py-1 text-xs font-medium`}
                    >
                      {course.status}
                    </Badge>
                  </div>

                  {/* Instructor Info */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-black/60 backdrop-blur-md rounded-xl p-3">
                      <p className="text-white text-sm font-medium mb-1">
                        Ментор: {course.instructor}
                      </p>
                      <p className="text-white/80 text-xs">
                        Длительность: {course.duration}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Course Content */}
                <div className="p-6">
                  <div className="mb-4">
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                      <span className="gradient-text">{course.title.split(' - ')[0]}</span>
                      {course.title.includes(' - ') && (
                        <span className="text-white"> - {course.title.split(' - ')[1]}</span>
                      )}
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed">
                      {course.description}
                    </p>
                  </div>

                  {/* Action Button */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className={`w-3 h-3 rounded-full ${
                        course.isOpen ? 'bg-green-500' : 'bg-red-500'
                      }`}></div>
                      <span className="text-xs text-white/60">
                        {course.isOpen ? 'Открыта' : 'Скоро'}
                      </span>
                    </div>

                    <Button
                      size="sm"
                      className={`${
                        course.isOpen
                          ? 'bg-primary hover:bg-primary/80 text-white'
                          : 'bg-white/10 text-white/60 cursor-not-allowed'
                      } transition-all duration-200`}
                      disabled={!course.isOpen}
                    >
                      {course.isOpen ? 'Подробнее' : 'Недоступно'}
                    </Button>
                  </div>
                </div>

                {/* Hover overlay effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-16">
          <Button
            variant="outline"
            size="lg"
            className="border-white text-white hover:bg-white hover:text-black transition-all duration-300 px-8 py-3"
          >
            Больше курсов
          </Button>
        </div>
      </div>
    </section>
  )
}
