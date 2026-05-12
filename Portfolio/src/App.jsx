import { useEffect } from "react"

import AOS from "aos"
import "aos/dist/aos.css"

import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Skills from "./components/Skills"
import SkillProgress from "./components/SkillProgress"
import Projects from "./components/Projects"
import Experience from "./components/Experience"
import Achievements from "./components/Achievements"
import Certificates from "./components/Certificates"
import GithubStats from "./components/GithuhStats"
import Timeline from "./components/Timeline"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import Particles from "./components/Particles"

const App = () => {

  useEffect(() => {

    AOS.init({
      duration: 1000,
      once: true,
    })

  }, [])

  return (

    <>
    <Particles/>

      <Navbar />

      <Hero />

      <About />

      <Skills />

      <SkillProgress />

      <Projects />

      <Experience />

      <Achievements />

      <Certificates />

      <GithubStats />

      <Timeline />

      <Contact />

      <Footer />
    </>

  )
}

export default App