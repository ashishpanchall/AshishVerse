import axios from "axios"

const Contact = () => {

  const handleSubmit = async (e) => {

    e.preventDefault()

    const formData = {

      name: e.target[0].value,
      email: e.target[1].value,
      message: e.target[2].value

    }

    try {

      await axios.post(
        "http://localhost:5000/send-email",
        formData
      )

      alert(
`✨ Thanks for visiting my portfolio!

Your message has been sent successfully 🚀

I will connect with you soon.

— Ashish Panchal`
      )

      e.target.reset()

      window.location.href = "#home"

    }

    catch (error) {

      alert("❌ Failed To Send Message")

      console.log(error)

    }

  }

  return (

    <section
      className="container contact"
      id="contact"
      data-aos="zoom-in"
    >

      <h2>Contact Me</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Your Name"
          required
        />

        <input
          type="email"
          placeholder="Your Email"
          required
        />

        <textarea
          placeholder="Your Message"
          required
        ></textarea>

        <button type="submit">
          Send Message
        </button>

      </form>

    </section>
  )
}

export default Contact