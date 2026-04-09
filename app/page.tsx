import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { About } from "@/components/about"
import { Services } from "@/components/services"
import { Professionals } from "@/components/professionals"
import { Gallery } from "@/components/gallery"
import { Booking } from "@/components/booking"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Features />
      <About />
      <Services />
      <Professionals />
      <Gallery />
      <Booking />
      <Footer />
    </main>
  )
}
