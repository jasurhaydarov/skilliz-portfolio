'use client'

import { useState, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Clock, Users, Star, Calendar } from 'lucide-react'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function CoursesPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', label: 'Все курсы' },
    { id: 'design', label: 'Дизайн' },
    { id: 'motion', label: 'Motion' },
    { id: 'ui-ux', label: 'UI/UX' },
    { id: 'marketing', label: 'Маркетинг' }
  ]

  const courses = [
    {
      id: 1,
      title: 'SMD - Motion Design',
      category: 'motion',
      description: 'Полный курс Motion-дизайна от основ до профессионального уровня. Изучите After Effects, Cinema 4D и создавайте потрясающие анимации.',
      instructor: 'Артур Смирнов',
      duration: '3 месяца',
      lessons: 24,
      students: 450,
      rating: 4.9,
      price: 25000,
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      status: 'Открыт',
      level: 'Начинающий',
      skills: ['After Effects', 'Cinema 4D', 'Анимация', 'Композиция']
    },
    {
      id: 2,
      title: 'DIGITAL ART',
      category: 'design',
      description: 'Освойте цифровое искусство с нуля. От основ рисования до создания концепт-артов и иллюстраций.',
      instructor: 'Часлав Петров',
      duration: '2 месяца',
      lessons: 16,
      students: 320,
      rating: 4.8,
      price: 18000,
      image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      status: 'Скоро',
      level: 'Начинающий',
      skills: ['Photoshop', 'Procreate', 'Композиция', 'Цветоведение']
    },
    {
      id: 3,
      title: 'UX/UI Design',
      category: 'ui-ux',
      description: 'Создавайте удобные и красивые интерфейсы. Изучите принципы UX, работу в Figma и создание дизайн-систем.',
      instructor: 'Урмат Алиев',
      duration: '2.5 месяца',
      lessons: 20,
      students: 280,
      rating: 4.9,
      price: 22000,
      image: 'https://images.unsplash.com/photo-1559028006-448665bd7c7f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      status: 'Открыт',
      level: 'Средний',
      skills: ['Figma', 'Prototyping', 'User Research', 'Design Systems']
    },
    {
      id: 4,
      title: 'SMM & Content',
      category: 'marketing',
      description: 'Полный курс по социальным сетям. Создание контента, продвижение, аналитика и монетизация.',
      instructor: 'Алина Кадырова',
      duration: '1.5 месяца',
      lessons: 12,
      students: 180,
      rating: 4.7,
      price: 15000,
      image: 'https://images.unsplash.com/photo-1611926653458-09294b3142bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      status: 'Открыт',
      level: 'Начинающий',
      skills: ['Instagram', 'TikTok', 'Content Strategy', 'Analytics']
    },
    {
      id: 5,
      title: '3D Моделирование',
      category: 'design',
      description: 'Изучите Blender и создавайте 3D модели, анимации и рендеры профессионального качества.',
      instructor: 'Данил Костенко',
      duration: '4 месяца',
      lessons: 32,
      students: 150,
      rating: 4.8,
      price: 30000,
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      status: 'Скоро',
      level: 'Продвинутый',
      skills: ['Blender', '3D Modeling', 'Rendering', 'Animation']
    },
    {
      id: 6,
      title: 'Веб-дизайн',
      category: 'design',
      description: 'Создавайте современные веб-сайты. От макета до интерактивного прототипа.',
      instructor: 'Максим Волков',
      duration: '2 месяца',
      lessons: 18,
      students: 200,
      rating: 4.6,
      price: 20000,
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      status: 'Открыт',
      level: 'Средний',
      skills: ['Figma', 'HTML/CSS', 'Responsive Design', 'Prototyping']
    }
  ]

  const filteredCourses = selectedCategory === 'all'
    ? courses
    : courses.filter(course => course.category === selectedCategory)

  useEffect(() => {
    // Page entrance animations
    gsap.fromTo('.courses-hero',
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
    )

    gsap.fromTo('.filter-tabs',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, delay: 0.3, ease: 'power3.out' }
    )
  }, [])

  useEffect(() => {
    // Animate course cards when filter changes
    gsap.fromTo('.course-card',
      { opacity: 0, y: 50, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out'
      }
    )
  }, [selectedCategory])

  return (
    <div className="min-h-screen bg-black">
      <Header />

      {/* Hero Section */}
      <section className="courses-hero pt-24 pb-16 bg-gradient-to-b from-black via-gray-900 to-black">
        <div className="container-custom text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6">
            <span className="gradient-text">Курсы</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto mb-12">
            Выберите курс и начните свой путь в креативной индустрии уже сегодня
          </p>

          {/* Course Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-black text-white mb-2">
                {courses.length}
              </div>
              <div className="text-white/60">Курсов</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-black text-white mb-2">
                {courses.reduce((sum, course) => sum + course.students, 0)}+
              </div>
              <div className="text-white/60">Студентов</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-black text-white mb-2">
                {courses.reduce((sum, course) => sum + course.lessons, 0)}
              </div>
              <div className="text-white/60">Уроков</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-black text-white mb-2">
                4.8
              </div>
              <div className="text-white/60">Рейтинг</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="filter-tabs py-8 bg-black/50">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                className={`${
                  selectedCategory === category.id
                    ? 'bg-primary text-white'
                    : 'border-white/20 text-white hover:bg-white/5'
                } transition-all duration-200`}
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course, index) => (
              <div
                key={course.id}
                className="course-card group bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden hover:border-primary/50 transition-all duration-500 card-hover"
              >
                {/* Course Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  {/* Status & Level Badges */}
                  <div className="absolute top-4 left-4 right-4 flex justify-between">
                    <Badge
                      variant={course.status === 'Открыт' ? 'default' : 'secondary'}
                      className={`${
                        course.status === 'Открыт'
                          ? 'bg-green-600 text-white'
                          : 'bg-orange-600 text-white'
                      }`}
                    >
                      {course.status}
                    </Badge>
                    <Badge variant="outline" className="bg-black/60 text-white border-white/20">
                      {course.level}
                    </Badge>
                  </div>

                  {/* Price */}
                  <div className="absolute bottom-4 right-4">
                    <div className="bg-black/80 backdrop-blur-sm rounded-xl px-3 py-2">
                      <div className="text-white font-bold text-lg">
                        {course.price.toLocaleString()} ₽
                      </div>
                    </div>
                  </div>
                </div>

                {/* Course Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                    {course.title}
                  </h3>

                  <p className="text-white/70 text-sm mb-4 line-clamp-2">
                    {course.description}
                  </p>

                  {/* Instructor */}
                  <div className="text-white/60 text-sm mb-4">
                    Ментор: <span className="text-white">{course.instructor}</span>
                  </div>

                  {/* Course Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center space-x-2 text-white/60 text-xs">
                      <Clock className="w-4 h-4" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-white/60 text-xs">
                      <Calendar className="w-4 h-4" />
                      <span>{course.lessons} уроков</span>
                    </div>
                    <div className="flex items-center space-x-2 text-white/60 text-xs">
                      <Users className="w-4 h-4" />
                      <span>{course.students} студентов</span>
                    </div>
                    <div className="flex items-center space-x-2 text-white/60 text-xs">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span>{course.rating}</span>
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2">
                      {course.skills.slice(0, 3).map((skill, skillIndex) => (
                        <Badge
                          key={skillIndex}
                          variant="secondary"
                          className="bg-white/10 text-white/80 text-xs"
                        >
                          {skill}
                        </Badge>
                      ))}
                      {course.skills.length > 3 && (
                        <Badge variant="secondary" className="bg-white/10 text-white/80 text-xs">
                          +{course.skills.length - 3}
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Action Button */}
                  <Button
                    className="w-full bg-primary hover:bg-primary/80 text-white"
                    disabled={course.status !== 'Открыт'}
                  >
                    {course.status === 'Открыт' ? 'Записаться на курс' : 'Скоро доступен'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
