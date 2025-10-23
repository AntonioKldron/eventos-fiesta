import Header from "@/components/header"
import Hero from "@/components/hero"
import About from "@/components/about"
import Packages from "@/components/packages"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Packages />
      <Contact />
      <Footer />
    </main>
  )
}
