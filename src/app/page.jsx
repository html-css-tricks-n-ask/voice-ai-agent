// app/page.jsx
import HeroSection from "./components/HeroSection";
import HowItWorks from './components/HowItWorks';
import Testimonials from "./components/Testomonials"
import Contact from "./components/Contact";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HowItWorks />
      <Testimonials />
      <Contact />
    </>
  )
}
