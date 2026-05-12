const Certificates = () => {

  const certificates = [

    {
      title: "MERN Stack Development",

      desc:
      "Completed Full Stack MERN Development Course with hands-on projects."
    },

    {
      title: "JavaScript Certification",

      desc:
      "Strong understanding of modern JavaScript APIs and asynchronous programming."
    }

  ]

  return (

    <section
      className="container certificates"
      data-aos="zoom-in"
    >

      <h2>Certificates</h2>

      <div className="certificate-grid">

        {
          certificates.map((item, index) => (

            <div
              className="project-card"
              key={index}
            >

              <h3>{item.title}</h3>

              <p>{item.desc}</p>

            </div>

          ))
        }

      </div>

    </section>

  )
}

export default Certificates