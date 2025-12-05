import React from "react"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger)
}

export default function StarWarsIntro() {
  const containerRef = useRef<HTMLDivElement>(null)
  const crawlContentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current || !crawlContentRef.current) return

    // ScrollTrigger untuk mengontrol animasi CSS
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top center", // Mulai ketika top container di center viewport
      end: "bottom top",
      onEnter: () => {
        // Mulai animasi ketika masuk viewport
        crawlContentRef.current.style.animation = "crawl 60s linear forwards"
      },
      onLeaveBack: () => {
        // Reset animasi ketika scroll keluar
        crawlContentRef.current.style.animation = "none"
      },
    })

    // Cleanup function
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-transparent overflow-hidden relative flex items-center justify-center"
    >
      {/* Starry Background */}
      <div className="absolute inset-0 stars"></div>

      {/* Opening Crawl Container */}
      <div className="relative z-10 w-180 lg:w-full lg:max-w-5xl lg:mx-auto">
        <div className="star-wars-crawl">
          <div ref={crawlContentRef} className="crawl-content">
            <div className="title">
              <p>About Me</p>
              <h1>Frontend and Mobile Developer</h1>
            </div>

            <p>
              Hi, my name is Muhamad Aditya Pratama Sudirman, a passionate
              Frontend and Mobile Developer who loves crafting clean,
              user-friendly, and visually engaging digital experiences. I
              specialize in building modern web and mobile applications using
              technologies like React, Next.js, Tailwind CSS, Kotlin, and Swift.
            </p>

            <p>
              With a strong focus on design and functionality, I enjoy turning
              creative ideas into smooth, responsive interfaces that not only
              look great but also deliver excellent performance. Whether it's a
              web dashboard, mobile app, or interactive UI, I aim to build
              products that feel intuitive and delightful to use.
            </p>

            <p>
              When I'm not coding, I enjoy exploring UI/UX trends, designing in
              Figma, and experimenting with animations that bring interfaces to
              life.
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes twinkle {
          0% {
            opacity: 0.3;
          }
          100% {
            opacity: 1;
          }
        }

        .star-wars-crawl {
          perspective: 400px;
          height: 800px;
          color: #f5c518;
          font-family: "Pathway Gothic One", sans-serif;
          font-size: 200%;
          font-weight: 600;
          letter-spacing: 6px;
          line-height: 150%;
          text-align: justify;
          overflow: hidden;
          transform: rotateX(25deg);
        }

        .crawl-content {
          position: relative;
          top: 800px;
          /* Animation dihilangkan dari sini, akan dikontrol oleh ScrollTrigger */
        }

        .title {
          text-align: center;
          margin-bottom: 100px;
        }

        .title p {
          margin: 0 0 20px;
          font-size: 80%;
          opacity: 0.7;
        }

        .title h1 {
          margin: 0;
          font-size: 180%;
          text-transform: uppercase;
        }

        @keyframes crawl {
          0% {
            top: 800px;
            transform: rotateX(25deg) translateZ(0);
          }
          100% {
            top: -3000px;
            transform: rotateX(25deg) translateZ(-1500px);
          }
        }
        }
      `}</style>
    </div>
  )
}
