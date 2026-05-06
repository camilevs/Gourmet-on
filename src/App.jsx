import Navbar      from './components/Navbar'
import Hero        from './components/Hero'
import Benefits    from './components/Benefits'
import FoodMenu    from './components/FoodMenu'
import Testimonials from './components/Testimonials'
import ContactForm from './components/ContactForm'
import Footer      from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Benefits />
        <FoodMenu />
        <Testimonials />
        <ContactForm />
      </main>
      <Footer />
    </>
  )
}
