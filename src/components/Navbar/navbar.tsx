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
  const navLinksRef = useRef(null)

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
        delay: 3.2,
        ease: "power3.out",
      },
    )
    gsap.from([logoRef.current, navLinksRef.current], {
      opacity: 0,
      y: -10,
      duration: 1,
      delay: 4.5,
      ease: "power3.out",
    })
  }, [])

  const handleScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string,
  ) => {
    e.preventDefault()
    const element = document.querySelector(targetId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <nav
      ref={navRef}
      className={`top-0 text-white p-5 md:p-10 flex items-center justify-between 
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
          <img
            src="/PortFolio.svg"
            alt="Portfolio Logo"
            className="h-8 md:h-10"
          />
        </Link>
      </div>

      {/* Navigation */}
      <div
        ref={navLinksRef}
        className="flex items-center gap-1 md:gap-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full p-1 md:p-1.5 shadow-2xl"
      >
        {[
          { name: "Skill", id: "#skill" },
          { name: "Project", id: "#project" },
          { name: "Find Me", id: "#find-me" },
        ].map((item) => (
          <Link
            key={item.id}
            href={item.id}
            onClick={(e) => handleScroll(e, item.id)}
            className="px-3 py-1.5 text-sm font-medium hover:bg-white/10 rounded-full transition-colors duration-300"
          >
            {item.name}
          </Link>
        ))}
      </div>
    </nav>
  )
}
