"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export default function Skill() {
  const skillTextRef = useRef<HTMLHeadingElement>(null)
  const experienceRef = useRef<HTMLDivElement>(null)
  const whiteOverlayRef = useRef<HTMLDivElement>(null)
  const barRefs = useRef<(HTMLDivElement | null)[]>([])
  const containerRef = useRef<HTMLDivElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (
      !skillTextRef.current ||
      !experienceRef.current ||
      !whiteOverlayRef.current
    )
      return

    const exp = gsap.timeline({
      scrollTrigger: {
        trigger: experienceRef.current,
        start: "top top",
        end: "+=4000",
        scrub: true,
        pin: experienceRef.current,
      },
    })

    // Zoom text
    exp.to(skillTextRef.current, {
      scale: 25,
      ease: "power2.in",
      transformOrigin: "center center",
      duration: 2.5,
    })

    // White overlay scale X
    exp.fromTo(
      whiteOverlayRef.current,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "power2.inOut",
        duration: 2,
      },
      "-=1" // Mulai 1 detik sebelum zoom selesai
    )

    // Text fade out
    exp.to(
      skillTextRef.current,
      {
        opacity: 0,
        duration: 1,
        ease: "power2.in",
      },
      "-=1.5"
    )

    // Background menjadi putih
    exp.to(
      experienceRef.current,
      {
        backgroundColor: "#ffffff",
        duration: 1.5,
      },
      "-=2"
    )
  }, [])

  useEffect(() => {
    if (!containerRef.current) return

    gsap.from(cardRef.current, {
      opacity: 0,
      y: 30,
      ease: "power3.inout",
    })

    // Animasi untuk semua bars
    barRefs.current.forEach((bar) => {
      if (!bar) return

      gsap.fromTo(
        bar,
        {
          scaleX: 0,
          transformOrigin: "left center",
        },
        {
          scaleX: 1,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      )
    })
  }, [])

  const addToRefs = (el: HTMLDivElement | null, index: number) => {
    if (el && !barRefs.current.includes(el)) {
      barRefs.current[index] = el
    }
  }

  const skills = [
    { name: "Html + CSS + Java", percentage: 95 },
    { name: "Swift", percentage: 80 },
    { name: "Flutter", percentage: 90 },
    { name: "JavaScript", percentage: 95 },
  ]

  return (
    <>
      <div
        ref={experienceRef}
        className="experience relative w-full h-screen bg-black z-10 overflow-hidden"
      >
        {/* White Overlay - langsung putih */}
        <div
          ref={whiteOverlayRef}
          className="absolute top-0 left-0 bg-white w-full h-full z-20 pointer-events-none transform origin-left scale-x-0"
        />

        <div className="experience-middle-container w-full h-screen flex justify-center items-center relative z-30">
          <h1
            ref={skillTextRef}
            className="text-7xl md:text-9xl font-black text-white transform scale-100"
            style={{
              transformOrigin: "center center",
            }}
          >
            SKILL
          </h1>
        </div>
      </div>

      <section
        className="h-screen lg:w-full bg-white text-black flex justify-center items-center"
        ref={containerRef}
      >
        <div ref={cardRef}>
          <div className="border-5 border-black w-100 lg:w-175 h-100 rounded-4xl grid gap-0 py-10 px-5 shadow-2xl">
            {skills.map((skill, index) => (
              <div
                key={skill.name}
                className="flex justify-between items-center"
              >
                <div className="flex-1">
                  <p>{skill.name}</p>
                  <div className="border-2 lg:w-150 h-5 flex items-center align-middle pl-1">
                    <div
                      ref={(el) => addToRefs(el, index)}
                      className="bg-black h-3 transform scale-x-0"
                      style={{
                        width: `${skill.percentage}%`,
                        transformOrigin: "left center",
                      }}
                    />
                  </div>
                </div>
                <div>{skill.percentage}%</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
