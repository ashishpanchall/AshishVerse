const Achievements = () => {

  const achievements = [

    "Built multiple MERN Stack applications",

    "Developed RESTful APIs and CRUD systems",

    "Integrated third-party APIs",

    "Strong responsive UI knowledge"

  ]

  return (

    <section className="container achievements">

      <h2>Achievements</h2>

      <ul>

        {
          achievements.map((item, index) => (

            <li key={index}>
              ✔ {item}
            </li>

          ))
        }

      </ul>

    </section>

  )
}

export default Achievements