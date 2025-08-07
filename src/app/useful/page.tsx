'use client'

import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Clock, Eye, Heart, Share2 } from 'lucide-react'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function UsefulPage() {
  const articles = [
    {
      id: 1,
      title: '10 лайфхаков для дизайнеров',
      subtitle: '#Лайфхаки',
      category: 'Дизайн',
      description: 'Советы и трюки, которые помогут вам работать эффективнее и создавать лучшие дизайны.',
      content: 'Узнайте секреты профессиональных дизайнеров: как работать с сетками, выбирать цвета и создавать гармоничные композиции.',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      author: 'Артур Смирнов',
      readTime: '5 мин',
      views: 1250,
      likes: 89,
      date: '2024-01-15',
      featured: true
    },
    {
      id: 2,
      title: 'Тренды моды 2024',
      subtitle: '#Мода: Тренды',
      category: 'Стиль',
      description: 'Актуальные тренды в мире моды и стиля, которые будут популярны в этом году.',
      content: 'Разбираем основные направления в fashion-индустрии: цвета, формы, материалы и аксессуары.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      author: 'Алина Кадырова',
      readTime: '7 мин',
      views: 890,
      likes: 67,
      date: '2024-01-12',
      featured: true
    },
    {
      id: 3,
      title: 'Новости Instagram',
      subtitle: 'INSTAGRAM',
      category: 'Социальные сети',
      description: 'Последние обновления и новые функции Instagram для креативов и бизнеса.',
      content: 'Обзор новых инструментов для создания контента, продвижения и монетизации в Instagram.',
      image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      author: 'Максим Волков',
      readTime: '4 мин',
      views: 1100,
      likes: 78,
      date: '2024-01-10',
      featured: true
    },
    {
      id: 4,
      title: 'Основы композиции в дизайне',
      subtitle: '#Теория',
      category: 'Дизайн',
      description: 'Изучаем принципы построения композиции: баланс, ритм, контраст и гармония.',
      content: 'Подробный разбор теоретических основ композиции с практическими примерами.',
      image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      author: 'Часлав Петров',
      readTime: '8 мин',
      views: 756,
      likes: 54,
      date: '2024-01-08',
      featured: false
    },
    {
      id: 5,
      title: 'Motion Design: с чего начать',
      subtitle: '#Туториал',
      category: 'Motion',
      description: 'Пошаговое руководство для начинающих motion-дизайнеров.',
      content: 'Рассказываем про основные принципы анимации и необходимые программы для старта.',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      author: 'Урмат Алиев',
      readTime: '10 мин',
      views: 932,
      likes: 71,
      date: '2024-01-05',
      featured: false
    },
    {
      id: 6,
      title: 'Цветовая психология в UX',
      subtitle: '#UX/UI',
      category: 'UX/UI',
      description: 'Как цвет влияет на поведение пользователей и конверсию.',
      content: 'Изучаем психологию цвета и её применение в интерфейсах для улучшения пользовательского опыта.',
      image: 'https://images.unsplash.com/photo-1559028006-448665bd7c7f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      author: 'Данил Костенко',
      readTime: '6 мин',
      views: 678,
      likes: 45,
      date: '2024-01-03',
      featured: false
    }
  ]

  const categories = [
    'Все',
    'Дизайн',
    'Motion',
    'UX/UI',
    'Стиль',
    'Социальные сети'
  ]

  useEffect(() => {
    // Page entrance animations
    gsap.fromTo('.useful-hero',
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
    )

    gsap.fromTo('.article-card',
      { opacity: 0, y: 80, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.articles-grid',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    )
  }, [])

  const featuredArticles = articles.filter(article => article.featured)
  const regularArticles = articles.filter(article => !article.featured)

  return (
    <div className="min-h-screen bg-black">
      <Header />

      {/* Hero Section */}
      <section className="useful-hero pt-24 pb-16 bg-gradient-to-b from-black via-gray-900 to-black">
        <div className="container-custom text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6">
            О <span className="gradient-text">полезном</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto mb-12">
            Лайфхаки, тренды и полезные материалы для креативных профессионалов
          </p>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="py-16">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-12 text-center">
            Рекомендуем
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {/* Large Featured Article */}
            <div className="lg:col-span-2 lg:row-span-2">
              <div className="article-card group relative h-96 lg:h-full bg-gradient-to-br from-orange-500/20 to-yellow-500/20 rounded-3xl overflow-hidden border border-white/10 hover:border-orange-500/50 transition-all duration-500 card-hover">
                <img
                  src={featuredArticles[0]?.image}
                  alt={featuredArticles[0]?.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                <div className="absolute bottom-6 left-6 right-6">
                  <Badge className="bg-orange-500 text-white mb-4">
                    {featuredArticles[0]?.category}
                  </Badge>
                  <h3 className="text-2xl md:text-3xl font-black text-white mb-2">
                    {featuredArticles[0]?.title}
                  </h3>
                  <p className="text-lg gradient-text font-semibold mb-4">
                    {featuredArticles[0]?.subtitle}
                  </p>
                  <p className="text-white/80 mb-6 hidden md:block">
                    {featuredArticles[0]?.content}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-white/60 text-sm">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{featuredArticles[0]?.readTime}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Eye className="w-4 h-4" />
                        <span>{featuredArticles[0]?.views}</span>
                      </div>
                    </div>
                    <Button size="sm" className="bg-white/20 hover:bg-white hover:text-black transition-all duration-300">
                      Читать
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Smaller Featured Articles */}
            <div className="space-y-8">
              {featuredArticles.slice(1, 3).map((article, index) => (
                <div
                  key={article.id}
                  className="article-card group relative h-44 bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-3xl overflow-hidden border border-white/10 hover:border-pink-500/50 transition-all duration-500 card-hover"
                >
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                  <div className="absolute bottom-4 left-4 right-4">
                    <Badge className="bg-pink-500 text-white mb-2">
                      {article.category}
                    </Badge>
                    <h3 className="text-lg font-black text-white mb-1">
                      {article.title}
                    </h3>
                    <p className="text-sm gradient-text font-semibold mb-3">
                      {article.subtitle}
                    </p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-white/60 text-xs">
                        <Clock className="w-3 h-3" />
                        <span>{article.readTime}</span>
                      </div>
                      <Button size="sm" className="bg-primary text-white hover:bg-primary/80 text-xs">
                        Читать
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-black/50">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <Button
                key={index}
                variant={index === 0 ? "default" : "outline"}
                className={`${
                  index === 0
                    ? 'bg-primary text-white'
                    : 'border-white/20 text-white hover:bg-white/5'
                } transition-all duration-200`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="articles-grid py-16">
        <div className="container-custom">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-12 text-center">
            Все материалы
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularArticles.map((article) => (
              <div
                key={article.id}
                className="article-card group bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden hover:border-primary/50 transition-all duration-500 card-hover"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  <div className="absolute top-4 left-4">
                    <Badge className="bg-primary text-white">
                      {article.category}
                    </Badge>
                  </div>

                  <div className="absolute bottom-4 right-4">
                    <div className="flex items-center space-x-2">
                      <button className="w-8 h-8 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center text-white/80 hover:text-white transition-colors">
                        <Heart className="w-4 h-4" />
                      </button>
                      <button className="w-8 h-8 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center text-white/80 hover:text-white transition-colors">
                        <Share2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>

                  <p className="text-primary font-semibold text-sm mb-3">
                    {article.subtitle}
                  </p>

                  <p className="text-white/70 text-sm mb-4">
                    {article.description}
                  </p>

                  <div className="flex items-center justify-between text-white/60 text-xs mb-4">
                    <span>Автор: {article.author}</span>
                    <span>{article.date}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-white/60 text-xs">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3 h-3" />
                        <span>{article.readTime}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Eye className="w-3 h-3" />
                        <span>{article.views}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Heart className="w-3 h-3" />
                        <span>{article.likes}</span>
                      </div>
                    </div>

                    <Button size="sm" className="bg-primary hover:bg-primary/80 text-white">
                      Читать
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-16 bg-gradient-to-r from-primary/10 to-purple-500/10">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-black text-white mb-6">
            Будьте в курсе новинок
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Подпишитесь на нашу рассылку и получайте самые свежие материалы и лайфхаки прямо на почту
          </p>

          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Ваш email"
              className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/50 focus:outline-none focus:border-primary"
            />
            <Button className="bg-primary hover:bg-primary/80 text-white px-6 py-3">
              Подписаться
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
