import Header from '@/components/Header'
import HeroSection from '@/components/HeroSection'
import StatsSection from '@/components/StatsSection'
import CoursesSection from '@/components/CoursesSection'
import AboutSection from '@/components/AboutSection'
import FAQSection from '@/components/FAQSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Header />
      <HeroSection />
      <StatsSection />
      <CoursesSection />
      <AboutSection />
      <FAQSection />
      <Footer />
    </main>
  )
}
