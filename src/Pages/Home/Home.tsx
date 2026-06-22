import { Carousel } from "./Carousel"
import { Contacts } from "./Contacts"
import { Hero } from "./Hero"
import { Services } from "./Services"
import { Testimonials } from "./Testimonials"

export const Home = () => {
  return (
    <>
      <Hero />
      <Carousel />
      <Services />
      <Testimonials />
      <Contacts />
    </>
  )
}
