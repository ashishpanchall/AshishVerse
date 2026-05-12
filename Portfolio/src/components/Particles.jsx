import { useEffect } from "react"

const Particles = () => {

  useEffect(() => {

    window.particlesJS("particles-js", {

      particles: {

        number: {
          value: 80
        },

        color: {
          value: "#38bdf8"
        },

        shape: {
          type: "circle"
        },

        opacity: {
          value: 0.5
        },

        size: {
          value: 3
        },

        move: {
          speed: 2
        },

        links: {
          enable: true,
          color: "#38bdf8",
          distance: 150,
          opacity: 0.3
        }

      }

    })

  }, [])

  return <div id="particles-js"></div>
}

export default Particles