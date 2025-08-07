'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function Footer() {
  const navigationLinks = [
    { label: 'Курсы', href: '/courses' },
    { label: 'Полезное', href: '/useful' },
    { label: 'Отзывы', href: '/reviews' }
  ]

  const socialLinks = [
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/u.skill.z/',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      )
    },
    {
      name: 'TikTok',
      href: 'https://www.tiktok.com/@uskil.zzsssszz',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-.88-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
        </svg>
      )
    },
    {
      name: 'YouTube',
      href: 'https://www.youtube.com/channel/UCMOANSqh_IfUFCZ2bo1z3Bg',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      )
    }
  ]

  const contactInfo = {
    phone: '+996 554 201 506',
    telegram: 'https://t.me/JalilUskillz',
    whatsapp: 'https://api.whatsapp.com/message/LXAO5R2BKDMPD1',
    email: 'u.skillz.edu@gmail.com'
  }

  return (
    <footer className="bg-gray-900 border-t border-white/10">
      <div className="container-custom">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 py-16">
          {/* Company Info */}
          <div className="md:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <div className="text-3xl font-black">
                <span className="gradient-text">u!</span>
              </div>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              © 2023 | U!SkillZ | Все права защищены.
              Креативное ментальное заведение.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white/5 hover:bg-primary/20 border border-white/10 hover:border-primary/30 rounded-lg flex items-center justify-center text-white/60 hover:text-primary transition-all duration-200"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-1">
            <h3 className="text-white font-semibold text-lg mb-6">О нас</h3>
            <nav className="space-y-4">
              {navigationLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-white/60 hover:text-white transition-colors duration-200 text-sm"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Social */}
          <div className="md:col-span-1">
            <h3 className="text-white font-semibold text-lg mb-6">Social</h3>
            <nav className="space-y-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-white/60 hover:text-white transition-colors duration-200 text-sm"
                >
                  {social.name}
                </a>
              ))}
            </nav>
          </div>

          {/* Contacts */}
          <div className="md:col-span-1">
            <h3 className="text-white font-semibold text-lg mb-6">Контакты</h3>
            <div className="space-y-4">
              <a
                href={`tel:${contactInfo.phone}`}
                className="block text-white/60 hover:text-white transition-colors duration-200 text-sm"
              >
                {contactInfo.phone}
              </a>
              <a
                href={contactInfo.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-white/60 hover:text-white transition-colors duration-200 text-sm"
              >
                Telegram
              </a>
              <a
                href={contactInfo.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-white/60 hover:text-white transition-colors duration-200 text-sm"
              >
                WhatsApp
              </a>
              <a
                href={`mailto:${contactInfo.email}`}
                className="block text-white/60 hover:text-white transition-colors duration-200 text-sm"
              >
                {contactInfo.email}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4">
              <Link
                href="/privacy"
                className="text-white/60 hover:text-white transition-colors duration-200 text-sm"
              >
                Политика конфиденциальности
              </Link>
              <Link
                href="/terms"
                className="text-white/60 hover:text-white transition-colors duration-200 text-sm"
              >
                Договор оферта
              </Link>
            </div>

            <div className="flex items-center space-x-4">
              {/* Payment methods */}
              <div className="flex items-center space-x-2">
                <div className="w-8 h-5 bg-white/10 rounded border border-white/20 flex items-center justify-center">
                  <span className="text-xs text-white font-bold">VISA</span>
                </div>
                <div className="w-8 h-5 bg-white/10 rounded border border-white/20 flex items-center justify-center">
                  <span className="text-xs text-white font-bold">MC</span>
                </div>
              </div>

              <Button
                asChild
                size="sm"
                className="bg-primary hover:bg-primary/80 text-white"
              >
                <Link href="/login">Личный кабинет</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
