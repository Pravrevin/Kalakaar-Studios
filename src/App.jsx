import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FeaturedArtists from './components/FeaturedArtists'
import Categories from './components/Categories'
import HowItWorks from './components/HowItWorks'
import Testimonials from './components/Testimonials'
import ClientLogos from './components/ClientLogos'
import BookingCTA from './components/BookingCTA'
import Footer from './components/Footer'

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <FeaturedArtists />
      <Categories />
      <HowItWorks />
      <Testimonials />
      <ClientLogos />
      <BookingCTA />
      <Footer />
    </div>
  )
}

export default App
