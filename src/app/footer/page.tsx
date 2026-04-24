"use client"
import React, { useState, useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export default function Footer() {
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState("")

  const containerRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLDivElement>(null)
  const socialRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      })

      // Title Entrance
      tl.fromTo(
        titleRef.current,
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" }
      )

      // Glass Form Entrance
      tl.fromTo(
        formRef.current,
        { y: 80, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 1.2, ease: "power3.out" },
        "-=0.8"
      )

      // Social Links Stagger Entrance
      if (socialRef.current) {
        tl.fromTo(
          socialRef.current.children,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "back.out(1.5)" },
          "-=0.6"
        )
      }
    })

    return () => ctx.revert()
  }, [])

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
    <div id="find-me" ref={containerRef} className="relative w-full min-h-screen bg-black py-32 overflow-hidden">

      {/* Background Ambient Blobs for Glass Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[20%] left-[15%] w-[40vw] h-[40vw] bg-blue-600/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[20%] right-[15%] w-[30vw] h-[30vw] bg-purple-600/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="relative z-10 w-full flex flex-col items-center">

        {/* Massive Title */}
        <div ref={titleRef} className="text-5xl sm:text-7xl lg:text-9xl px-5 text-white font-black mb-16 tracking-tighter text-center w-full">
          Reach Me
        </div>

        {/* Glassmorphism Form Container */}
        <div className="w-full px-4 flex justify-center mb-24">
          <div ref={formRef} className="w-full max-w-xl bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden relative group">

            {/* Subtle Hover Glow on Form */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

            <div className="p-8 sm:p-12 relative z-10">
              <div className="flex justify-center mb-10">
                <div className="text-3xl sm:text-4xl font-bold text-white tracking-tight">Let's Collab</div>
              </div>

              <div className="flex flex-col gap-6 w-full">
                <div>
                  <label className="text-sm sm:text-base font-semibold text-gray-300 ml-2 mb-2 block uppercase tracking-wider">Email</label>
                  <input
                    className="w-full h-14 px-5 bg-black/20 border border-white/10 rounded-2xl text-white text-base sm:text-lg focus:outline-none focus:border-blue-400 focus:bg-white/5 transition-all duration-300 placeholder-gray-600"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                  />
                </div>

                <div>
                  <label className="text-sm sm:text-base font-semibold text-gray-300 ml-2 mb-2 block uppercase tracking-wider">Message</label>
                  <textarea
                    className="w-full h-32 md:h-40 p-5 bg-black/20 border border-white/10 rounded-2xl text-white text-base sm:text-lg focus:outline-none focus:border-blue-400 focus:bg-white/5 transition-all duration-300 placeholder-gray-600 resize-none"
                    placeholder="Tell me about your project..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>

                {success && (
                  <div className="text-center text-green-400 text-base font-medium py-2 bg-green-500/10 rounded-xl border border-green-500/20">
                    {success}
                  </div>
                )}

                <div className="flex justify-center mt-6">
                  <button
                    onClick={sendMessage}
                    disabled={loading}
                    className="bg-blue-200/10 backdrop-blur-lg w-40 h-10 rounded-2xl font-extrabold cursor-pointer hover:bg-blue-500/10 shadow-sm shadow-blue-500
                  active:translate-y-1 active:shadow-none transition-all duration-150 ease-in-out"
                  >
                    {loading ? "Sending..." : "Send Message"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Social Links & Footer Bottom */}
        <div className="flex flex-col items-center justify-center w-full">
          <div className="text-lg text-gray-400 mb-8 font-semibold tracking-widest uppercase">Find Me</div>
          <div ref={socialRef} className="flex justify-center gap-8 sm:gap-12 text-white font-medium text-base sm:text-lg">
            <a
              href="https://www.instagram.com/mhadityaps/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="relative overflow-hidden group pb-1"
            >
              <span className="relative z-10 group-hover:text-blue-400 transition-colors duration-300">Instagram</span>
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-blue-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </a>
            <a
              href="https://github.com/mhadityaps05"
              target="_blank"
              rel="noopener noreferrer"
              className="relative overflow-hidden group pb-1"
            >
              <span className="relative z-10 group-hover:text-white transition-colors duration-300">GitHub</span>
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </a>
            <a
              href="https://www.linkedin.com/in/muhamad-aditya-pratama-sudirman-a864a532b/"
              target="_blank"
              rel="noopener noreferrer"
              className="relative overflow-hidden group pb-1"
            >
              <span className="relative z-10 group-hover:text-blue-500 transition-colors duration-300">LinkedIn</span>
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-blue-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright Line */}
      <div className="absolute bottom-8 left-0 w-full text-center px-4">
        <div className="w-full max-w-4xl mx-auto pt-8 border-t border-white/10 text-gray-500 text-xs sm:text-sm font-medium tracking-wide">
          made with love | copyright 2026 mhadityaps porto
        </div>
      </div>

    </div>
  )
}
