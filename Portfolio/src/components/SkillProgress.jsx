const SkillProgress = () => {

  return (

    <section
      className="container progress-section"
      data-aos="fade-up"
    >

      <h2>Professional Skills</h2>

      {/* HTML */}

      <div className="progress-box">

        <div className="progress-title">
          <span>HTML</span>
          <span>95%</span>
        </div>

        <div className="progress-bar">
          <div className="progress-fill html-fill"></div>
        </div>

      </div>

      {/* CSS */}

      <div className="progress-box">

        <div className="progress-title">
          <span>CSS</span>
          <span>92%</span>
        </div>

        <div className="progress-bar">
          <div className="progress-fill css-fill"></div>
        </div>

      </div>

      {/* JavaScript */}

      <div className="progress-box">

        <div className="progress-title">
          <span>JavaScript</span>
          <span>83%</span>
        </div>

        <div className="progress-bar">
          <div className="progress-fill js-fill"></div>
        </div>

      </div>

      {/* React */}

      <div className="progress-box">

        <div className="progress-title">
          <span>React.js</span>
          <span>85%</span>
        </div>

        <div className="progress-bar">
          <div className="progress-fill react-fill"></div>
        </div>

      </div>

      {/* Node */}

      <div className="progress-box">

        <div className="progress-title">
          <span>Node.js</span>
          <span>80%</span>
        </div>

        <div className="progress-bar">
          <div className="progress-fill node-fill"></div>
        </div>

      </div>

      {/* MongoDB */}

      <div className="progress-box">

        <div className="progress-title">
          <span>MongoDB</span>
          <span>85%</span>
        </div>

        <div className="progress-bar">
          <div className="progress-fill mongo-fill"></div>
        </div>

      </div>

    </section>

  )
}

export default SkillProgress