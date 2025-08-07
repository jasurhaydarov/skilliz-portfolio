'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const subtitleRef = useRef<HTMLDivElement>(null)
  const socialRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Main title animation
      gsap.fromTo(titleRef.current,
        {
          opacity: 0,
          y: 100,
          scale: 0.8
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.2,
          ease: 'power3.out',
          delay: 0.5
        }
      )

      // Subtitle animation
      gsap.fromTo(subtitleRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.8,
          ease: 'power3.out'
        }
      )

      // Social icons animation
      gsap.fromTo('.social-icon',
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          delay: 1.2,
          stagger: 0.1,
          ease: 'power3.out'
        }
      )

      // Student portraits animation
      gsap.fromTo('.student-portrait',
        {
          opacity: 0,
          scale: 0.5,
          rotation: -10
        },
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 1,
          delay: 0.3,
          stagger: 0.1,
          ease: 'elastic.out(1, 0.8)'
        }
      )

      // Background parallax effect
      gsap.to('.hero-bg', {
        yPercent: -50,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden hero-gradient">
      {/* Background with student portraits */}
      <div className="hero-bg absolute inset-0 flex items-center justify-center">
        <div className="relative w-full max-w-6xl mx-auto px-4">
          {/* Student portraits grid - mimicking the original layout */}
          <div className="absolute inset-0 grid grid-cols-3 md:grid-cols-6 gap-4 opacity-40">
            {/* Left side portraits */}
            <div className="student-portrait col-span-1 h-96 md:h-screen bg-gradient-to-b from-pink-600/20 to-transparent rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1494790108755-2616b612b47c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                alt="Student"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="student-portrait col-span-1 h-96 md:h-screen bg-gradient-to-b from-purple-600/20 to-transparent rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                alt="Student"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="student-portrait col-span-1 h-96 md:h-screen bg-gradient-to-b from-blue-600/20 to-transparent rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                alt="Student"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Right side portraits */}
            <div className="student-portrait col-span-1 h-96 md:h-screen bg-gradient-to-b from-green-600/20 to-transparent rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                alt="Student"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="student-portrait col-span-1 h-96 md:h-screen bg-gradient-to-b from-orange-600/20 to-transparent rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                alt="Student"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="student-portrait col-span-1 h-96 md:h-screen bg-gradient-to-b from-yellow-600/20 to-transparent rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                alt="Student"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Central content */}
      <div className="relative z-10 text-center">
        {/* Main logo/title */}
        <div ref={titleRef} className="mb-6">
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white mb-4">
            <span className="gradient-text">U!</span>{' '}
            <span className="text-white">Skillz</span>
          </h1>
        </div>

        {/* Subtitle */}
        <div ref={subtitleRef}>
          <p className="text-xl md:text-2xl lg:text-3xl text-white/90 font-medium">
            Школа креативных профессий
          </p>
        </div>

        {/* Social media icons */}
        {/* <div ref={socialRef} className="absolute right-4 md:right-8 top-1/2 transform -translate-y-1/2 flex flex-col space-y-4">
          <a href="#" className="social-icon w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-primary transition-colors duration-200">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>
          <a href="#" className="social-icon w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-primary transition-colors duration-200">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.098.119.112.222.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z" />
            </svg>
          </a>
          <a href="#" className="social-icon w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-primary transition-colors duration-200">
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
            </svg>
          </a>
        </div> */}

        {/* Cookie notice */}
        {/* <div className="absolute bottom-4 left-4 bg-black/50 backdrop-blur-md rounded-lg p-4 max-w-xs text-sm text-white">
          <p className="mb-2">Этот сайт использует cookies, что мы не помним.</p>
          <button className="bg-white text-black px-4 py-1 rounded text-xs font-medium hover:bg-gray-200 transition-colors">
            OK
          </button>
        </div> */}
      </div>
    </section>
  )
}
