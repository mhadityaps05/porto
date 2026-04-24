"use client"

import React, { useEffect, useRef } from "react"
import gsap from "gsap"

export default function Loader({ onComplete }: { onComplete?: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const leftDoorRef = useRef<HTMLDivElement>(null)
  const rightDoorRef = useRef<HTMLDivElement>(null)
  const logoRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    // Disable scroll globally
    document.body.style.overflow = "hidden"
    document.body.style.touchAction = "none"

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = "auto"
          document.body.style.touchAction = "auto"
          if (onComplete) onComplete()
        },
      })

      // Logo fade in/out
      tl.fromTo(logoRef.current, {
        opacity: 0,
        scale: 0.8,
      }, {
        opacity: 1,
        scale: 1,
        duration: 1.5,
        ease: "power2.out",
      })
      .to(logoRef.current, {
        opacity: 0,
        scale: 1.1,
        duration: 0.8,
        ease: "power2.inOut",
        delay: 0.5,
      })

      // Open doors
      tl.to(leftDoorRef.current, {
        xPercent: -100,
        duration: 1.5,
        ease: "power4.inOut",
      }, "doors")
      
      tl.to(rightDoorRef.current, {
        xPercent: 100,
        duration: 1.5,
        ease: "power4.inOut",
      }, "doors")
      
      // Hide the main container after doors are open
      tl.set(containerRef.current, { display: "none" })
    })

    return () => {
      document.body.style.overflow = "auto"
      document.body.style.touchAction = "auto"
      ctx.revert()
    }
  }, [onComplete])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[99999] flex items-center justify-center overflow-hidden pointer-events-none"
    >
      {/* Left Door */}
      <div
        ref={leftDoorRef}
        className="absolute top-0 left-0 w-1/2 h-full bg-black pointer-events-auto"
      />
      
      {/* Right Door */}
      <div
        ref={rightDoorRef}
        className="absolute top-0 right-0 w-1/2 h-full bg-black pointer-events-auto"
      />

      {/* Logo */}
      <img
        ref={logoRef}
        src="/PortFolio.svg"
        alt="Portfolio Logo"
        className="relative z-10 w-40 md:w-56 opacity-0 pointer-events-none"
      />
    </div>
  )
}
