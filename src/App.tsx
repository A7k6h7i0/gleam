import Header from './components/Header'
import HeroSlider from './components/HeroSlider'
import AboutSection from './components/AboutSection'
import PortfolioGrid from './components/PortfolioGrid'
import Testimonial from './components/Testimonial'
import BlogSection from './components/BlogSection'
import ContactCTA from './components/ContactCTA'
import InstagramFeed from './components/InstagramFeed'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Header />
      <main>
        <HeroSlider />
        <AboutSection />
        <PortfolioGrid />
        <Testimonial />
        <BlogSection />
        <ContactCTA />
        <InstagramFeed />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}
