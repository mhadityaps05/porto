"use client"
import React, { useState } from "react"

export default function Footer() {
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState("")

  const sendMessage = async () => {
    setLoading(true)
    setSuccess("")

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, message }),
    })

    setLoading(false)

    if (res.ok) {
      setSuccess("Message sent! 🚀")
      setEmail("")
      setMessage("")
    } else {
      setSuccess("Failed to send message ❌")
    }
  }
  return (
    <div className="w-full h-auto bg-white pb-15">
      <div className="text-8xl pl-15 text-black">Reach Me</div>
      <div className="text-black grid justify-center pt-15">
        <div className="flex justify-center">
          <div className="text-4xl">Let's Collab</div>
        </div>
        <div className="border-2 rounded-2xl border-black/20 lg:w-150 h-auto">
          <div className="p-10">
            <div className="grid gap-5">
              <div className="text-2xl">email</div>
              <input
                className="p-5 border text-lg w-full h-10 rounded-2xl border-black/10"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@gmail.com"
              ></input>
              <div className="text-2xl">Message</div>
              <textarea
                className=" border text-lg w-full h-30 rounded-2xl border-black/10 p-5"
                placeholder="Job Description"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              ></textarea>
              {success && (
                <div className="text-center text-green-600 text-lg">
                  {success}
                </div>
              )}
              <div className="flex justify-center">
                <button
                  onClick={sendMessage}
                  disabled={loading}
                  className="border cursor-pointer hover:shadow-gray-400 w-50 h-10 rounded-4xl  hover:bg-black hover:text-white active:translate-y-1 active:shadow-none transition-all duration-150 ease-in-out"
                >
                  {loading ? "Sending..." : "Send"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="grid justify-center">
        <div className="flex justify-center">
          <div className="text-xl text-black pt-10">Find Me</div>
        </div>
        <div className="flex justify-center gap-5 text-gray-400">
          <a
            href="https://www.instagram.com/mhadityaps/?hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-black cursor-pointer active:translate-y-1"
          >
            Instagram
          </a>
          <a
            href="https://github.com/mhadityaps05"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-black cursor-pointer active:translate-y-1"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/muhamad-aditya-pratama-sudirman-a864a532b/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-black cursor-pointer active:translate-y-1"
          >
            Linkedin
          </a>
        </div>
      </div>
    </div>
  )
}
