'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { gsap } from 'gsap'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Eye, EyeOff, ArrowLeft } from 'lucide-react'

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<{email?: string, password?: string}>({})

  useEffect(() => {
    // Page entrance animations
    gsap.fromTo('.login-container',
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
    )

    gsap.fromTo('.login-form',
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 0.8, delay: 0.3, ease: 'power3.out' }
    )

    gsap.fromTo('.background-blur',
      { scale: 0, rotation: 0 },
      { scale: 1, rotation: 360, duration: 20, repeat: -1, ease: 'none' }
    )
  }, [])

  const validateForm = () => {
    const newErrors: {email?: string, password?: string} = {}

    if (!email) {
      newErrors.email = 'Email обязателен'
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Неверный формат email'
    }

    if (!password) {
      newErrors.password = 'Пароль обязателен'
    } else if (password.length < 6) {
      newErrors.password = 'Пароль должен быть не менее 6 символов'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      // Here you would typically handle the login logic
      console.log('Login attempt:', { email, password })
      // Simulate successful login
      gsap.to('.login-form', {
        scale: 1.05,
        duration: 0.2,
        yoyo: true,
        repeat: 1,
        ease: 'power2.inOut'
      })
    }
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="background-blur absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="background-blur absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl" style={{animationDelay: '10s'}}></div>
        <div className="background-blur absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl" style={{animationDelay: '5s'}}></div>
      </div>

      {/* Back to home button */}
      <Link
        href="/"
        className="absolute top-8 left-8 z-10 flex items-center space-x-2 text-white/60 hover:text-white transition-colors duration-200"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>На главную</span>
      </Link>

      {/* Main login container */}
      <div className="login-container relative z-10 w-full max-w-md px-4">
        {/* Logo */}
        <div className="text-center mb-12">
          <Link href="/" className="inline-block">
            <div className="text-5xl font-black mb-4">
              <span className="gradient-text">u!</span>
              <span className="text-white ml-2">Skillz</span>
            </div>
          </Link>
          <p className="text-white/60 text-lg">Войдите в свой аккаунт</p>
        </div>

        {/* Login form */}
        <div className="login-form bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 md:p-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email field */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-white font-medium">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.email@example.com"
                className="bg-white/5 border-white/20 text-white placeholder:text-white/40 focus:border-primary focus:ring-primary h-12"
              />
              {errors.email && (
                <p className="text-red-400 text-sm">{errors.email}</p>
              )}
            </div>

            {/* Password field */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-white font-medium">
                Пароль
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Введите пароль"
                  className="bg-white/5 border-white/20 text-white placeholder:text-white/40 focus:border-primary focus:ring-primary h-12 pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-400 text-sm">{errors.password}</p>
              )}
            </div>

            {/* Remember me & Forgot password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-primary bg-white/5 border-white/20 rounded focus:ring-primary"
                />
                <span className="text-white/60 text-sm">Запомнить меня</span>
              </label>
              <Link
                href="/forgot-password"
                className="text-primary hover:text-primary/80 text-sm transition-colors"
              >
                Забыли пароль?
              </Link>
            </div>

            {/* Submit button */}
            <Button
              type="submit"
              className="w-full h-12 bg-primary hover:bg-primary/80 text-white font-semibold text-lg rounded-xl transition-all duration-200"
            >
              Войти
            </Button>
          </form>

          {/* Social login */}
          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/10"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-transparent text-white/60">или</span>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <Button
                variant="outline"
                className="w-full h-12 border-white/20 text-white hover:bg-white/5 transition-all duration-200"
              >
                <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Войти через Google
              </Button>
            </div>
          </div>

          {/* Sign up link */}
          <div className="mt-8 text-center">
            <p className="text-white/60">
              Нет аккаунта?{' '}
              <Link
                href="/register"
                className="text-primary hover:text-primary/80 font-medium transition-colors"
              >
                Зарегистрироваться
              </Link>
            </p>
          </div>
        </div>

        {/* Additional info */}
        <div className="text-center mt-8">
          <p className="text-white/40 text-sm">
            Продолжая, вы соглашаетесь с{' '}
            <Link href="/terms" className="text-white/60 hover:text-white transition-colors">
              условиями использования
            </Link>{' '}
            и{' '}
            <Link href="/privacy" className="text-white/60 hover:text-white transition-colors">
              политикой конфиденциальности
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
