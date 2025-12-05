"use client"
import StarWarsCrawl from "@/components/animation/starwarstextanimation"
import React, { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export default function Aboutme() {
  const containerRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<HTMLDivElement>(null)
  const hasAnimatedRef = useRef(false)

  // Create stars with different properties
  const stars = Array.from({ length: 150 }).map((_, i) => {
    const size = Math.random() * 3 + 1
    const animationType =
      Math.random() > 0.7
        ? "twinkle-fast"
        : Math.random() > 0.5
        ? "twinkle-slow"
        : "twinkle"

    return {
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      size,
      animation: animationType,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.8 + 0.2,
    }
  })

  useEffect(() => {
    if (
      !containerRef.current ||
      !animationRef.current ||
      hasAnimatedRef.current
    )
      return

    const ctx = gsap.context(() => {
      // Setup ScrollTrigger untuk mendeteksi ketika section aboutme masuk viewport
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top 80%", // Mulai ketika 80% dari top section terlihat
        end: "bottom 20%",
        onEnter: () => {
          if (!hasAnimatedRef.current) {
            hasAnimatedRef.current = true

            // Trigger animasi StarWarsCrawl
            gsap.to(animationRef.current, {
              opacity: 1,
              duration: 1,
              onStart: () => {
                // Jika StarWarsCrawl komponen memiliki method untuk memulai animasi
                if ((animationRef.current as any)?.startAnimation) {
                  ;(animationRef.current as any).startAnimation()
                }
              },
            })
          }
        },
        onEnterBack: () => {
          if (!hasAnimatedRef.current) {
            hasAnimatedRef.current = true

            gsap.to(animationRef.current, {
              opacity: 1,
              duration: 1,
              onStart: () => {
                if ((animationRef.current as any)?.startAnimation) {
                  ;(animationRef.current as any).startAnimation()
                }
              },
            })
          }
        },
      })

      // Set initial state - sembunyikan animasi sampai trigger
      gsap.set(animationRef.current, { opacity: 0 })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={containerRef}
      id="about"
      className="min-h-screen flex justify-center relative overflow-hidden bg-black"
    >
      {/* Enhanced Starry Background */}
      <div className="absolute inset-0 z-0">
        {stars.map((star) => (
          <div
            key={star.id}
            className={`absolute rounded-full bg-white ${star.animation}`}
            style={{
              top: `${star.top}%`,
              left: `${star.left}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: `${star.delay}s`,
              opacity: star.opacity,
            }}
          ></div>
        ))}

        {/* Some larger "special" stars */}
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={`large-${i}`}
            className="absolute rounded-full bg-yellow-200 animate-twinkle-slow"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: "4px",
              height: "4px",
              animationDelay: `${Math.random() * 4}s`,
              opacity: Math.random() * 0.6 + 0.4,
            }}
          />
        ))}
      </div>

      <div ref={animationRef}>
        <StarWarsCrawl />
      </div>

      {/* Tambahkan style untuk animasi bintang */}
      <style jsx>{`
        @keyframes twinkle {
          0%,
          100% {
            opacity: 0.2;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.1);
          }
        }

        @keyframes twinkle-slow {
          0%,
          100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.05);
          }
        }

        @keyframes twinkle-fast {
          0%,
          100% {
            opacity: 0.1;
            transform: scale(1);
          }
          50% {
            opacity: 0.9;
            transform: scale(1.2);
          }
        }

        .twinkle {
          animation: twinkle 3s ease-in-out infinite;
        }

        .twinkle-slow {
          animation: twinkle-slow 5s ease-in-out infinite;
        }

        .twinkle-fast {
          animation: twinkle-fast 1.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}
