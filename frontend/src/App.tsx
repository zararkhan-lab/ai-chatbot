import { useState } from "react"
import "./App.css"

function App() {

  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello! How can I help you today?",
    },
  ])

  const sendMessage = async () => {

    if (!message.trim()) return

    const userMessage = {
      sender: "user",
      text: message,
    }

    setMessages((prev) => [...prev, userMessage])

    const currentMessage = message
    setMessage("")

    try {

      const response = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: currentMessage,
        }),
      })

      const data = await response.json()

      const botMessage = {
        sender: "bot",
        text: data.reply,
      }

      setMessages((prev) => [...prev, botMessage])

    } catch (error) {

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Something went wrong.",
        },
      ])
    }
  }

  return (
    <div className="main-container">

      {/* LEFT SIDE */}
      <div className="info-section">

        <h1>ChatBot</h1>

        <p className="description">
          A modern AI-powered chatbot designed to provide
          real-time support, intelligent responses, and
          seamless user interaction for websites and businesses.
        </p>

        <div className="feature-box">
           <ul>
            <li>⊙  Instant AI Responses.</li>
            <li>⊙  Smart AI Conversations.</li>
            <li>⊙  Modern Dark UI.</li>
            <li>⊙  Responsive Design.</li>
            <li>⊙  API Integration.</li>
          </ul>
        </div>

        
      </div>

      {/* RIGHT SIDE */}
      <div className="chatbot-section">

        <div className="chatbot-container">

          {/* HEADER */}
          <div className="chat-header">
            <div>
              <div className="logo-section">
<img src="/bot.png" alt="bot" className="bot-avatar" />  <div>
    <h2>Chat Here</h2>
    <span>Online</span>
  </div>
</div>
              
            </div>

            <button>X</button>
          </div>

          {/* CHAT AREA */}
          <div className="chat-body">

            {messages.map((msg, index) => (

              <div
                key={index}
                className={
                  msg.sender === "user"
                    ? "user-message"
                    : "bot-message"
                }
              >
                {msg.text}
              </div>

            ))}

          </div>

            {/* INPUT */}
<div className="chat-input">

  <input
    type="text"
    placeholder="Type your message..."
    value={message}
    onChange={(e) => setMessage(e.target.value)}
    onKeyDown={(e) => {
      if (e.key === "Enter") {
        sendMessage()
      }
    }}
  />

  <button onClick={sendMessage}>
    Send
  </button>

</div>



        </div>

      </div>
<div className="watermark">
  ZararKhan
</div>
    </div>
  )
}

export default App