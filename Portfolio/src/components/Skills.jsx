const Skills = () => {

  const skills = [

    { name: "HTML5", className: "html" },

    { name: "CSS3", className: "css" },

    { name: "JavaScript", className: "js" },

    { name: "React.js", className: "react" },

    { name: "Redux", className: "redux" },

    { name: "Tailwind CSS", className: "tailwind" },

    { name: "Node.js", className: "node" },

    { name: "Express.js", className: "express" },

    { name: "REST API", className: "api" },

    { name: "MongoDB", className: "mongo" },

    { name: "Mongoose", className: "mongoose" },

    { name: "Git", className: "git" },

    { name: "GitHub", className: "github" },

    { name: "Postman", className: "postman" },

    { name: "VS Code", className: "vscode" },

    { name: "Data Structures", className: "dsa" },

    { name: "Problem Solving", className: "problem" },

    { name: "Responsive Design", className: "responsive" }

  ]

  return (

    <section
      className="container skills"
      id="skills"
      data-aos="fade-right"
    >

      <h2>Skills</h2>

      <div className="skills-grid">

        {
          skills.map((skill, index) => (

            <span
              key={index}
              className={skill.className}
            >
              {skill.name}
            </span>

          ))
        }

      </div>

    </section>

  )
}

export default Skills