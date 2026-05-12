import profile from "../assets/profile.png"
import resume from "../assets/AshishPanchalResume.pdf"

import {
  FaGithub,
  FaLinkedin,
  FaInstagram
} from "react-icons/fa"

const Hero = () => {

  return (

    <section
      className="hero container"
      id="home"
       data-aos="fade-right"
    >

      <div
        className="hero-text"
      
      >

        <h1>
          Hello, I'm
          <span> Ashish Panchal</span>
        </h1>

        <h2 className="typing">
          MERN Stack Developer
        </h2>

        <p>
          I build scalable and modern web applications
          using MongoDB, Express.js, React.js, and Node.js.
          Passionate about creating modern UI
          and solving real-world problems.
        </p>

        {/* Resume */}

        <a href={resume} download>
          <button>
            Download Resume
          </button>
        </a>

        {/* Social Icons */}

        <div className="social-icons">

          <a
            href="https://github.com/ashishpanchall"
            target="_blank"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/ashish-panchal-b46b61344"
            target="_blank"
          >
            <FaLinkedin />
          </a>

          <a
            href="https://instagram.com/ashishpanchal1026"
            target="_blank"
          >
            <FaInstagram />
          </a>

        </div>

      </div>

      <div data-aos="zoom-in">

        <img
          src={profile}
          alt="profile"
        />

      </div>

    </section>

  )
}

export default Hero