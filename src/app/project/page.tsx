"use client"
import React, { useRef, useEffect, useState } from "react"
import { ArrowBigLeft, ArrowBigRight } from "lucide-react"
import { gsap } from "gsap"

export default function Project() {
  const projects = [
    {
      title: "Reality Reads",
      desc: "Reality Reads adalah proyek cerita berbasis Augmented Reality (AR) yang saya kembangkan menggunakan Unity. Seluruh konten ceritanya—mulai dari animasi, object placement, hingga visual ambience AR—dibangun di Unity menggunakan AR Foundation. Akses ke cerita AR ini dilakukan melalui aplikasi utama yang saya buat dengan Flutter, yang berfungsi sebagai portal untuk memilih cerita dan menjalankan modul AR dari Unity. Kombinasi Flutter (app interface) dan Unity (AR content) menciptakan pengalaman membaca baru yang lebih interaktif, visual, dan immersive.",
      img: "/project_img/project_1.png",
    },
    {
      title: "Project Lain",
      desc: "Deskripsi project kedua...",
    },
    {
      title: "Project Ketiga",
      desc: "Deskripsi project ketiga...",
    },
  ]

  const [currentIndex, setCurrentIndex] = useState(0)
  const contentRef = useRef(null)
  const startX = useRef(0)

  // --- ANIMASI GSAP ---

  const animateSlide = (direction: "left" | "right", callback: () => void) => {
    // animasi keluar
    gsap.to(contentRef.current, {
      x: direction === "right" ? -120 : 120,
      opacity: 0,
      scale: 0.95,
      filter: "blur(6px)",
      duration: 0.35,
      ease: "power3.in",
      onComplete: () => {
        callback() // ganti project
        // animasi masuk
        gsap.fromTo(
          contentRef.current,
          {
            x: direction === "right" ? 120 : -120,
            opacity: 0,
            scale: 0.96,
            filter: "blur(6px)",
          },
          {
            x: 0,
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            duration: 0.55,
            ease: "power4.out",
          }
        )
      },
    })
  }

  const nextProject = () => {
    animateSlide("right", () => {
      setCurrentIndex((prev) => (prev + 1) % projects.length)
    })
  }

  const prevProject = () => {
    animateSlide("left", () => {
      setCurrentIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1))
    })
  }

  return (
    <div className="bg-white w-full h-auto">
      <div className="text-8xl text-black pl-10 lg:pl-15 pb-5">My Project</div>

      <div className="border lg:grid justify-center p-15 lg:gap-10">
        {/* ARROWS */}
        <div className="absolute z-0 pt-50 flex text-black">
          <div className="pr-50 lg:pr-325">
            <ArrowBigLeft
              onClick={prevProject}
              size={50}
              className="text-gray-400 hover:text-black cursor-pointer active:translate-x-1 transition-all duration-150 ease-in-out"
            />
          </div>

          <ArrowBigRight
            onClick={nextProject}
            size={50}
            className="text-gray-400 hover:text-black cursor-pointer active:translate-x-1 transition-all duration-150 ease-in-out"
          />
        </div>

        {/* CONTENT */}
        <div ref={contentRef} className="lg:grid">
          <div className="lg:flex lg:gap-50">
            <img
              className="border rounded-2xl w-100 h-100"
              src={projects[currentIndex].img}
              alt="no img"
            ></img>
            <div className="lg:w-150 w-auto grid gap-5 pt-5 lg:pt-0">
              <div className="text-black text-4xl">
                {projects[currentIndex].title}
              </div>

              <div className="text-xl text-justify text-gray-400">
                {projects[currentIndex].desc}
              </div>

              <div className="text-black/50 hover:text-black/80 cursor-pointer">
                See more
              </div>
            </div>
          </div>
        </div>

        {/* INDEX INDICATOR */}
        <div className="flex justify-center text-black/50">
          {currentIndex + 1}
        </div>
      </div>
    </div>
  )
}
