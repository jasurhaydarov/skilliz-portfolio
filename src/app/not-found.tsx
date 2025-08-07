'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { gsap } from 'gsap'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Home, Search } from 'lucide-react'

export default function NotFound() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 404 number animation
      gsap.fromTo('.error-number',
        {
          opacity: 0,
          scale: 0.5,
          rotationY: 180
        },
        {
          opacity: 1,
          scale: 1,
          rotationY: 0,
          duration: 1.2,
          ease: 'elastic.out(1, 0.8)',
          delay: 0.2
        }
      )

      // Text animations
      gsap.fromTo('.error-title',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.5,
          ease: 'power3.out'
        }
      )

      gsap.fromTo('.error-description',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.7,
          ease: 'power3.out'
        }
      )

      gsap.fromTo('.error-actions',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.9,
          ease: 'power3.out'
        }
      )

      // Floating elements animation
      gsap.to('.floating-element', {
        y: -20,
        duration: 2,
        repeat: -1,
        yoyo: true,
        stagger: 0.5,
        ease: 'power2.inOut'
      })

      // Background blur animation
      gsap.to('.bg-blur', {
        rotation: 360,
        duration: 20,
        repeat: -1,
        ease: 'none'
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef} className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="bg-blur absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="bg-blur absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" style={{animationDelay: '10s'}}></div>
        <div className="bg-blur absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" style={{animationDelay: '5s'}}></div>
      </div>

      {/* Floating creative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="floating-element absolute top-1/4 left-1/6 text-6xl opacity-20">✨</div>
        <div className="floating-element absolute top-3/4 right-1/6 text-4xl opacity-20" style={{animationDelay: '1s'}}>🎨</div>
        <div className="floating-element absolute top-1/2 left-1/12 text-5xl opacity-20" style={{animationDelay: '2s'}}>🚀</div>
        <div className="floating-element absolute bottom-1/4 right-1/12 text-3xl opacity-20" style={{animationDelay: '1.5s'}}>💡</div>
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Back to home link */}
        <Link
          href="/"
          className="absolute -top-16 left-0 flex items-center space-x-2 text-white/60 hover:text-white transition-colors duration-200"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>На главную</span>
        </Link>

        {/* 404 Number */}
        <div className="error-number mb-8">
          <h1 className="text-8xl md:text-9xl lg:text-[12rem] font-black">
            <span className="gradient-text">4</span>
            <span className="text-white">0</span>
            <span className="gradient-text">4</span>
          </h1>
        </div>

        {/* Error message */}
        <div className="error-title mb-6">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4">
            Страница не найдена
          </h2>
        </div>

        <div className="error-description mb-12">
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
            Похоже, что страница, которую вы ищете, была перемещена, удалена или не существует.
            Но не расстраивайтесь — мы поможем вам найти то, что нужно!
          </p>
        </div>

        {/* Action buttons */}
        <div className="error-actions space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/80 text-white px-8 py-4 text-lg font-semibold w-full sm:w-auto"
          >
            <Link href="/" className="flex items-center justify-center space-x-2">
              <Home className="w-5 h-5" />
              <span>Вернуться домой</span>
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="border-white/20 text-white hover:bg-white/5 px-8 py-4 text-lg font-semibold w-full sm:w-auto"
          >
            <Link href="/courses" className="flex items-center justify-center space-x-2">
              <Search className="w-5 h-5" />
              <span>Посмотреть курсы</span>
            </Link>
          </Button>
        </div>

        {/* Helpful links */}
        <div className="mt-16 pt-8 border-t border-white/10">
          <p className="text-white/60 mb-6">Возможно, вас заинтересует:</p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <Link
              href="/courses"
              className="text-white/60 hover:text-primary transition-colors duration-200"
            >
              Наши курсы
            </Link>
            <span className="text-white/30">•</span>
            <Link
              href="/useful"
              className="text-white/60 hover:text-primary transition-colors duration-200"
            >
              Полезные материалы
            </Link>
            <span className="text-white/30">•</span>
            <Link
              href="/login"
              className="text-white/60 hover:text-primary transition-colors duration-200"
            >
              Войти в аккаунт
            </Link>
            <span className="text-white/30">•</span>
            <a
              href="https://t.me/uskillz_support_bot"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-primary transition-colors duration-200"
            >
              Поддержка
            </a>
          </div>
        </div>

        {/* Contact info */}
        <div className="mt-12 bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6 md:p-8">
          <h3 className="text-xl font-bold text-white mb-4">Нужна помощь?</h3>
          <p className="text-white/70 mb-6">
            Если вы считаете, что это ошибка, или не можете найти нужную информацию,
            свяжитесь с нашей службой поддержки.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://t.me/uskillz_support_bot"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold transition-all duration-200"
            >
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="m20.665 3.717-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701h-.002l.002.001-.314 4.692c.46 0 .663-.211.921-.46l2.211-2.15 4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.434z"/>
              </svg>
              Написать в Telegram
            </a>
            <a
              href="mailto:u.skillz.edu@gmail.com"
              className="inline-flex items-center justify-center px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-full font-semibold transition-all duration-200"
            >
              Email поддержка
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
