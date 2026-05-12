const Timeline = () => {

  const journey = [

    {
      year: "2024",
      text: "Started Learning Web Development"
    },

    {
      year: "2025",
      text: "Built Full Stack MERN Projects"
    },

    {
      year: "2026",
      text: "Building Professional Portfolio & Real Projects"
    }

  ]

  return (

    <section
      className="container timeline-section"
      data-aos="fade-up"
    >

      <h2>My Journey</h2>

      <div className="timeline">

        {
          journey.map((item, index) => (

            <div
              className="timeline-item"
              key={index}
            >

              <h3>{item.year}</h3>

              <p>{item.text}</p>

            </div>

          ))
        }

      </div>

    </section>

  )
}

export default Timeline