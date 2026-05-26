const express = require("express")
const cors = require("cors")
require("dotenv").config()

const Groq = require("groq-sdk")

const app = express()

app.use(cors())
app.use(express.json())

// GROQ SETUP
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
})

// CHAT ROUTE
app.post("/chat", async (req, res) => {

  try {

    const { message } = req.body

    // CHECK EMPTY MESSAGE
    if (!message) {
      return res.status(400).json({
        error: "Message is required",
      })
    }

    // AI RESPONSE
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content:
            "You are a friendly AI assistant created by Zarar.",
        },
        {
          role: "user",
          content: message,
        },
      ],

      model: "llama-3.3-70b-versatile",
    })

    // SEND RESPONSE TO FRONTEND
    res.json({
      reply: chatCompletion.choices[0].message.content,
    })

  } catch (error) {

    console.log("ERROR:", error)

    res.status(500).json({
      error: "Something went wrong",
    })

  }

})

// SERVER START
app.listen(5000, () => {
  console.log("Server running on port 5000")
})