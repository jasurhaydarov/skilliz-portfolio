'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function FAQSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  const faqs = [
    {
      question: 'Как зарегистрироваться на курс?',
      answer: 'Для регистрации на курс просто выберите интересующий вас курс и нажмите кнопку "Записаться". Заполните форму с вашими данными, и мы свяжемся с вами для подтверждения записи.'
    },
    {
      question: 'Какие платежные методы принимаются?',
      answer: 'Мы принимаем все основные платежные методы: банковские карты Visa и MasterCard, онлайн-банкинг, электронные кошельки и рассрочку без процентов.'
    },
    {
      question: 'На какой срок будет доступ к урокам после окончания курса?',
      answer: 'После окончания курса у вас остается пожизненный доступ ко всем материалам курса, включая видеоуроки, дополнительные материалы и обновления программы.'
    },
    {
      question: 'Могу ли я получить возврат средств, если не удовлетворен курсом?',
      answer: 'Да, мы предоставляем гарантию возврата средств в течение 14 дней с момента начала курса, если вы не удовлетворены качеством обучения.'
    },
    {
      question: 'Каково время выполнения курса и регламент?',
      answer: 'Каждый курс имеет рекомендуемую продолжительность, но вы можете изучать материалы в своем темпе. Обычно студенты тратят 10-15 часов в неделю на изучение материалов.'
    },
    {
      question: 'Какие технические требования необходимы для прохождения курса?',
      answer: 'Для большинства курсов вам понадобится компьютер с доступом в интернет и установленное специализированное ПО (Adobe Creative Suite, Figma и др.). Подробные требования указаны на странице каждого курса.'
    },
    {
      question: 'Что делать, если у меня возникли проблемы с доступом к материалам курса?',
      answer: 'Если у вас возникли технические проблемы, обратитесь в нашу службу поддержки через Telegram или WhatsApp. Мы решим все вопросы в течение 24 часов.'
    }
  ]

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section title animation
      gsap.fromTo('.faq-title',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.faq-title',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      )

      // Accordion items animation
      gsap.fromTo('.faq-item',
        {
          opacity: 0,
          x: -50
        },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="section-padding bg-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="faq-title text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4">
            То, что ты всё равно не прочтёшь
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Часто задаваемые вопросы и ответы на них
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-4xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="faq-item bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-6 hover:border-primary/30 transition-all duration-300"
              >
                <AccordionTrigger className="text-left text-white hover:text-primary transition-colors duration-200 py-6 text-lg font-medium hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-white/80 pb-6 text-base leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary/10 to-purple-500/10 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-12 max-w-2xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Остались вопросы?
            </h3>
            <p className="text-lg text-white/80 mb-6">
              Свяжитесь с нами, и мы ответим на все ваши вопросы
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://t.me/uskillz_support_bot"
                className="inline-flex items-center justify-center px-6 py-3 bg-primary hover:bg-primary/80 text-white rounded-full font-semibold transition-all duration-200"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="m20.665 3.717-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701h-.002l.002.001-.314 4.692c.46 0 .663-.211.921-.46l2.211-2.15 4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.434z"/>
                </svg>
                Telegram
              </a>
              <a
                href="https://api.whatsapp.com/message/LXAO5R2BKDMPD1"
                className="inline-flex items-center justify-center px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-full font-semibold transition-all duration-200"
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                </svg>
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
