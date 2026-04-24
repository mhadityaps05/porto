"use client"

import Bg3D from "@/components/3d model/bg"
import React from "react"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollToPlugin } from "gsap/ScrollToPlugin"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollToPlugin)
}

export default function Homepage() {
  const boxRef = useRef(null)
  const imageRef = useRef(null)

  const smoothScrollTo = (target: string | HTMLElement) => {
    const element =
      typeof target === "string" ? document.getElementById(target) : target

    if (element) {
      gsap.to(window, {
        duration: 1,
        scrollTo: { y: element, offsetY: 50 },
        ease: "power2.inOut",
      })
    }
  }

  useEffect(() => {
    gsap.from(boxRef.current, {
      opacity: 0,
      x: -40,
      duration: 1.2,
      delay: 4.5,
    })

    gsap.fromTo(
      imageRef.current,
      {
        opacity: 0,
      },
      {
        opacity: 1,
        duration: 1.2,
        delay: 3.5,
      },
    )
  })
  return (
    <div className="relative min-h-screen w-full flex items-center">
      <img
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-40 md:opacity-100"
        src={"/bg.svg"}
        alt="background"
      />
      <div ref={imageRef} className="absolute inset-0 z-0 flex items-center justify-center opacity-50 md:opacity-100">
        <Bg3D />
      </div>

      {/* Text content */}
      <div
        ref={boxRef}
        className="relative z-10 w-full px-4 sm:px-10 lg:px-20 pt-20 sm:pt-32 pb-20"
      >
        <div className="rounded-4xl w-full max-w-md md:max-w-2xl lg:max-w-4xl p-6 sm:p-8 md:p-10 backdrop-blur-md bg-black/20 md:bg-white/5 border border-blue-300/20 flex flex-col-reverse md:flex-row gap-8 items-center md:items-start mx-auto md:mx-0">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
              Hi, My
            </h2>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2">
              <span className="text-white">Name is </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-200">
                Aditya
              </span>
            </h2>
            <h1 className="text-base sm:text-lg md:text-xl pt-5 text-gray-300">
              I love creating beautiful user experiences.
            </h1>
            <div className="pt-8 flex justify-center md:justify-start">
              <button
                onClick={() => smoothScrollTo("about")}
                className="bg-blue-200/10 backdrop-blur-lg w-30 h-10 rounded-2xl font-extrabold cursor-pointer hover:bg-blue-500/10 shadow-sm shadow-blue-500
                  active:translate-y-1 active:shadow-none transition-all duration-150 ease-in-out"
              >
                About me
              </button>
            </div>
          </div>
          <div className="shrink-0">
            <img
              src={"/pic.jpeg"}
              alt="Profile Picture"
              className="w-40 sm:w-48 lg:w-56 aspect-square rounded-full md:rounded-4xl border-2 border-white/10 object-cover shadow-2xl"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
