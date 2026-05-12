const Projects = () => {

  const projects = [

    {
      title: "Admin Dashboard",

      desc:
      "Modern admin dashboard with charts analytics and user management.",

      tech: ["React", "Node.js", "MongoDB"],

      github:
      "https://github.com/ashishpanchall/Mern-Admin-Dashboard",

      live:
      "https://statuesque-cannoli-7dece6.netlify.app/"
    },

    {
      title: "Authentication System",

      desc:
      "JWT authentication system with protected routes and user role management.",

      tech: ["Node.js", "Express", "React"],

      github:
      "https://github.com/ashishpanchall/Mern-Auth-System",

      live:
      "https://polite-sawine-c07dd7.netlify.app/"
    },

    {
      title: "Quiz Application",

      desc:
      "Interactive quiz app with dynamic questions and score tracking.",

      tech: ["React", "JavaScript", "API"],
      

      github:
      "https://github.com/ashishpanchall/React-Quiz-Application",

      live:
      "https://symphonious-creponne-1062f5.netlify.app/"
    }

  ]

  return (

    <section
      className="container projects"
      id="projects"
    >

      <h2 data-aos="fade-up">
        Featured Projects
      </h2>

      <div className="projects-grid">

        {
          projects.map((project, index) => (

            <div
              className="project-card"
              data-aos="zoom-in"
              key={index}
            >

              <h3>{project.title}</h3>

              <p>{project.desc}</p>

              <div className="tech">

                {
                  project.tech.map((item, i) => (

                    <span key={i}>
                      {item}
                    </span>

                  ))
                }

              </div>

              <div className="buttons">

                <a
                  href={project.github}
                  target="_blank"
                  className="btn code"
                >
                  Code
                </a>

                <a
                  href={project.live}
                  target="_blank"
                  className="btn live"
                >
                  Live
                </a>

              </div>

            </div>

          ))
        }

      </div>

    </section>

  )
}

export default Projects