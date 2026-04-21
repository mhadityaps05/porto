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

    const ctx = gsap.context(() => {
      const exp = gsap.timeline({
        scrollTrigger: {
          trigger: experienceRef.current,
          start: "top top",
          end: "+=4000",
          scrub: 1,
          pin: true,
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
        "-=1",
      )

      // Text fade out
      exp.to(
        skillTextRef.current,
        {
          opacity: 0,
          duration: 1,
          ease: "power2.in",
        },
        "-=1.5",
      )

      // Background becomes white
      exp.to(
        experienceRef.current,
        {
          backgroundColor: "#FFFFFF",
          duration: 1.5,
        },
        "-=2",
      )
    })

    return () => ctx.revert() // Cleanup
  }, [])

  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      // Card entrance animation
      gsap.from(cardRef.current, {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      })

      // Bar animations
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
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 70%",
              toggleActions: "play none none reverse",
            },
          },
        )
      })
    })

    return () => ctx.revert()
  }, [])

  const addToRefs = (el: HTMLDivElement | null, index: number) => {
    if (el) {
      barRefs.current[index] = el
    }
  }

  const skills = [
    { name: "HTML + CSS + JavaScript", percentage: 95 },
    { name: "Swift", percentage: 80 },
    { name: "Flutter", percentage: 90 },
    { name: "JavaScript", percentage: 95 },
    { name: "UI/UX Design", percentage: 98 },
  ]

  return (
    <>
      <div
        ref={experienceRef}
        className="experience relative w-full h-screen bg-black overflow-hidden"
      >
        {/* White Overlay */}
        <div
          ref={whiteOverlayRef}
          className="absolute top-0 left-0 bg-white w-full h-full pointer-events-none transform origin-left scale-x-0"
          style={{ zIndex: 20 }}
        />

        <div
          className="experience-middle-container w-full h-screen flex justify-center items-center relative"
          style={{ zIndex: 30 }}
        >
          <h1
            ref={skillTextRef}
            className="text-7xl md:text-9xl font-black text-white"
            style={{
              transformOrigin: "center center",
              transform: "scale(1)",
            }}
          >
            SKILL
          </h1>
        </div>
      </div>

      <section
        className="min-h-screen lg:w-full bg-white text-black flex justify-center items-center py-16 px-4"
        ref={containerRef}
      >
        <div ref={cardRef} className="w-full max-w-4xl">
          <div className="border-2 border-blue-300/30 rounded-4xl grid gap-0 py-10 px-5 md:px-10 shadow-2xl bg-white backdrop-blur-lg">
            {skills.map((skill, index) => (
              <div
                key={skill.name}
                className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 last:mb-0"
              >
                <div className="flex-1 w-full">
                  <p className="font-medium text-gray-700">{skill.name}</p>
                  <div className="border border-blue-300/30 w-full h-5 flex items-center rounded-full overflow-hidden mt-2">
                    <div
                      ref={(el) => addToRefs(el, index)}
                      className="bg-black h-5 rounded-full"
                      style={{
                        width: `${skill.percentage}%`,
                        transformOrigin: "left center",
                        transform: "scaleX(0)",
                      }}
                    />
                  </div>
                </div>
                <div className="ml-0 sm:ml-4 mt-1 sm:mt-0 font-semibold text-black">
                  {skill.percentage}%
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
