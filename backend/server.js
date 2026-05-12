const express = require("express")
const nodemailer = require("nodemailer")
const cors = require("cors")
require("dotenv").config()

const app = express()

app.use(cors())
app.use(express.json())

app.post("/send-email", async (req, res) => {

  const { name, email, message } = req.body

  try {

    const transporter = nodemailer.createTransport({

      service: "gmail",

      auth: {
        user: process.env.EMAIL,
        pass: process.env.PASSWORD
      }

    })

    const mailOptions = {

      from: email,

      to: process.env.EMAIL,

      subject: "New Portfolio Contact",

      html: `

        <h2>New Contact Message</h2>

        <p><b>Name:</b> ${name}</p>

        <p><b>Email:</b> ${email}</p>

        <p><b>Message:</b> ${message}</p>

      `
    }

    await transporter.sendMail(mailOptions)

    res.status(200).json({
      success: true,
      message: "Email Sent Successfully"
    })

  }

  catch (error) {

    console.log(error)

    res.status(500).json({
      success: false,
      message: "Email Failed"
    })

  }

})

app.listen(5000, () => {
  console.log("Server Running On Port 5000")
})