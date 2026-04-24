"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

const skills = [
  { 
    name: "Frontend Development", 
    tools: "JavaScript, HTML, CSS", 
    percentage: 95, 
    colSpan: "md:col-span-2", 
    rowSpan: "md:row-span-1", 
    gradient: "from-blue-500 to-cyan-400" 
  },
  { 
    name: "UI/UX Design", 
    tools: "Figma, Spline, Creative Tools", 
    percentage: 98, 
    colSpan: "md:col-span-1", 
    rowSpan: "md:row-span-2", 
    gradient: "from-purple-500 to-pink-400" 
  },
  { 
    name: "Mobile App (Flutter)", 
    tools: "Dart, Firebase, State Management", 
    percentage: 90, 
    colSpan: "md:col-span-1", 
    rowSpan: "md:row-span-1", 
    gradient: "from-green-400 to-emerald-600" 
  },
  { 
    name: "iOS Development", 
    tools: "Swift, UIKit, SwiftUI", 
    percentage: 80, 
    colSpan: "md:col-span-1", 
    rowSpan: "md:row-span-1", 
    gradient: "from-orange-400 to-red-500" 
  },
]

export default function Skill() {
  const containerRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLHeadingElement>(null)
  const bentoContainerRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    if (!containerRef.current || !textRef.current || !bentoContainerRef.current) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=3000",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      })

      // 1. Massive Zoom on the Text
      tl.to(textRef.current, {
        scale: 80,
        opacity: 0,
        ease: "power3.in",
        duration: 2,
        transformOrigin: "center center",
      })

      // 2. Reveal the Bento Box Container
      tl.fromTo(bentoContainerRef.current, 
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          pointerEvents: "auto",
          duration: 1.5,
          ease: "power2.out",
        }, 
        "-=1" // Overlap with the text zooming out
      )

      // 3. Stagger the Bento Cards in
      tl.fromTo(cardsRef.current, 
        { opacity: 0, y: 100 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.15,
          duration: 1,
          ease: "back.out(1.2)",
        },
        "-=1.2"
      )
      
      // 4. Animate the Progress Bars inside the cards
      cardsRef.current.forEach((card) => {
        if (!card) return;
        const progressBar = card.querySelector('.progress-fill');
        if (progressBar) {
          tl.fromTo(progressBar, 
            { scaleX: 0 },
            { scaleX: 1, duration: 1, ease: "power3.out" },
            "-=0.5"
          )
        }
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <div id="skill" className="relative w-full bg-black">
      <div ref={containerRef} className="w-full h-screen overflow-hidden relative flex justify-center items-center">
        
        {/* The Massive Fly-Through Text */}
        <h1 
          ref={textRef} 
          className="absolute z-20 text-[20vw] font-black text-white pointer-events-none select-none tracking-tighter"
          style={{ willChange: "transform, opacity" }}
        >
          SKILL
        </h1>

        {/* The Bento Box Grid (Revealed after zoom) */}
        <div 
          ref={bentoContainerRef} 
          className="absolute inset-0 z-10 flex justify-center items-center p-4 sm:p-10 lg:p-20 opacity-0 pointer-events-none"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 w-full max-w-6xl">
            {skills.map((skill, index) => (
              <div 
                key={skill.name}
                ref={(el) => { cardsRef.current[index] = el }}
                className={`group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden hover:border-white/20 transition-all duration-500 shadow-2xl ${skill.colSpan} ${skill.rowSpan}`}
              >
                {/* Background Glow */}
                <div className={`absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-br ${skill.gradient} rounded-full blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity duration-500`} />

                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">{skill.name}</h3>
                  <p className="text-gray-400 text-sm sm:text-base font-medium">{skill.tools}</p>
                </div>

                <div className="mt-8 sm:mt-12">
                  <div className="flex justify-between items-end mb-2">
                    <span className="text-white/60 text-xs sm:text-sm font-semibold uppercase tracking-wider">Proficiency</span>
                    <span className="text-white font-bold text-xl sm:text-2xl">{skill.percentage}%</span>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="w-full h-2 sm:h-3 bg-black/50 rounded-full overflow-hidden border border-white/5">
                    <div 
                      className={`progress-fill h-full bg-gradient-to-r ${skill.gradient} rounded-full origin-left`}
                      style={{ width: `${skill.percentage}%`, transform: 'scaleX(0)' }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
