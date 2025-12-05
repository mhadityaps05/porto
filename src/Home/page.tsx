"use client"

import Bg3D from "@/components/3d model/bg"
import React from "react"
import { useEffect, useRef } from "react"
import "aos/dist/aos.css"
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
      delay: 3.5,
    })

    gsap.fromTo(
      imageRef.current,
      {
        opacity: 0,
      },
      {
        opacity: 1,
        duration: 1.2,
        delay: 2,
      }
    )
  })
  return (
    <div className="min-w-s h-400">
      <div className="flex flex-col items-center justify-between overflow-hidden">
        <img
          className="absolute inset-0 object-cover z-0 m-5 lg:w-800
        "
          src={"/bg.svg"}
          alt="background"
        />
        <div ref={imageRef} className="absolute z-0">
          <Bg3D />
        </div>

        {/* Text content */}
        <div
          ref={boxRef}
          className="lg:pl-20 pt-35 flex flex-col justify-start gap-2 lg:w-full lg:pt-50 "
        >
          <div className="rounded-4xl w-100 h-auto lg:w-150 lg:h-auto p-5 pt-5 pl-5 backdrop-blur-lg bg-white/0 border border-blue-300/20 flex gap-10 flex-col-2">
            <div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
                Hi, My
              </h2>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
                <span className="text-white">Name is </span>
                <span className="text-transparent bg-clip-text bg-blue-200">
                  Aditya
                </span>
              </h2>
              <h1 className="text-lg sm:text-xl md:text-xl pt-5">
                I love creating beautiful user experiences.
              </h1>
              <div className="pt-5">
                <button
                  onClick={() => smoothScrollTo("about")}
                  className="bg-blue-200/10 backdrop-blur-lg w-30 h-10 rounded-2xl font-extrabold cursor-pointer hover:bg-blue-500/10 shadow-sm shadow-blue-500
                  active:translate-y-1 active:shadow-none transition-all duration-150 ease-in-out"
                >
                  About me
                </button>
              </div>
            </div>
            <div className="grid items-center">
              <img
                src={"/pic.jpg"}
                alt="pic"
                className="lg:w-30 lg:h-50 w-60 h-55 rounded-4xl border-1 border-gray-400/10"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
