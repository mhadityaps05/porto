"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import gsap from "gsap"

export default function Navbar() {
  const [isOpen] = useState(false)
  const [visible, setVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [isScrolled, setIsScrolled] = useState(false)
  const navRef = useRef(null)
  const logoRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      {
        opacity: -1,
        x: 0,
        scaleX: 0,
        transformOrigin: "center center",
      },
      {
        opacity: 1,
        scaleX: 1,
        height: "auto",
        duration: 1.5,
        ease: "power3.out",
      }
    )
    gsap.from(logoRef.current, {
      opacity: 0,
      y: -10,
      duration: 1,
      delay: 2,
      ease: "power3.out",
    })
  }, [])

  return (
    <nav
      ref={navRef}
      className={`top-0 text-white p-10 flex items-center justify-between 
    transition-all duration-300 z-50 border-b border-transparent overflow-hidden will-change-transform 
    [border-image:linear-gradient(90deg,#2541CD_0%,#5C70D2_50%,#8D99D6_100%)_1]
        ${visible ? "translate-y-0" : "-translate-y-full"}
        ${
          isScrolled
            ? "bg-black/90 backdrop-blur-sm shadow-lg"
            : "bg-transparent"
        }`}
    >
      {/* Logo */}
      <div ref={logoRef}>
        <Link href="/">
          <img src="/PortFolio.svg" />
        </Link>
      </div>
    </nav>
  )
}
