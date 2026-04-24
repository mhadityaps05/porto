"use client"
import gsap from "gsap"
import { useEffect, useRef } from "react"
import { ScrollToPlugin } from "gsap/ScrollToPlugin"
export default function Aboutme() {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)

  useEffect(() => {
    // Title animation
    gsap.fromTo(
      titleRef.current,
      {
        opacity: 0,
        y: -50,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
          end: "bottom 60%",
          toggleActions: "play none none reverse",
        },
      },
    )

    // Cards animation with ease-out for each card
    const cards = document.querySelectorAll(".about-card")
    cards.forEach((card, index) => {
      // Animate the card container
      gsap.fromTo(
        card,
        {
          opacity: 0,
          x: index % 2 === 0 ? -80 : 80,
          scale: 0.95,
        },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 0.7,
          delay: index * 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            end: "bottom 65%",
            toggleActions: "play none none reverse",
          },
        },
      )

      // Animate the text inside each card with ease-out
      const textElement = card.querySelector(".card-text")
      gsap.fromTo(
        textElement,
        {
          opacity: 0,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: index * 0.15 + 0.2,
          ease: "back.out(0.8)",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            end: "bottom 65%",
            toggleActions: "play none none reverse",
          },
        },
      )
    })

    // Icons floating animation
    const icons = document.querySelectorAll(
      ".animate-float1, .animate-float2, .animate-float3",
    )
    icons.forEach((icon, i) => {
      gsap.to(icon, {
        y: -15,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: i * 0.5,
      })
    })

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [])
  return (
    <div className="bg-black w-full min-h-screen relative py-20" id="about">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute z-0 top-[20%] left-[10%] lg:left-[20%] animate-float1 opacity-30 md:opacity-100">
          <img src={"/figma.png"} className="w-12 md:w-20" alt="Figma" />
        </div>
        <div className="absolute z-0 top-[50%] right-[10%] lg:right-[20%] animate-float2 opacity-30 md:opacity-100">
          <img src={"/vs.png"} className="w-12 md:w-20" alt="VS Code" />
        </div>
        <div className="absolute z-0 bottom-[20%] left-[50%] animate-float3 opacity-30 md:opacity-100">
          <img src={"/music.png"} className="w-12 md:w-20" alt="Music" />
        </div>
      </div>

      <div className="flex justify-center text-4xl sm:text-5xl md:text-6xl font-bold text-white relative z-10">About me</div>
      <div className="container mx-auto px-4 sm:px-6 md:px-8 mt-10 w-full max-w-5xl relative z-10">
        <div className="flex flex-col items-center justify-center gap-4 sm:gap-5 md:gap-6 max-w-4xl mx-auto">
          <div className="about-card w-full p-4 sm:p-5 md:p-6 rounded-xl backdrop-blur-lg bg-white/0 border border-blue-300/20 ">
            <p className="card-text">
              I am a Computer Science professional focused on building modern,
              user-friendly digital products with a strong emphasis on UI/UX and
              frontend development. I specialize in creating clean, responsive,
              and intuitive interfaces that deliver seamless user experiences
              across web and mobile platforms.
            </p>
          </div>
          <div className="about-card w-full p-4 sm:p-5 md:p-6 rounded-xl  backdrop-blur-lg bg-white/0 border border-blue-300/20 ">
            <p className="card-text">
              With solid experience in technologies such as Kotlin, JavaScript,
              Next.js, and Tailwind CSS, I bring designs to life with precision
              and performance in mind. I pay close attention to detail in
              layout, interaction, and usability, ensuring every product is not
              only visually appealing but also easy to use.
            </p>
          </div>
          <div className="about-card w-full p-4 sm:p-5 md:p-6 rounded-xl backdrop-blur-lg bg-white/0 border border-blue-300/20 ">
            <p className="card-text">
              In addition to frontend expertise, I have experience working with
              backend systems using tools like Supabase and Django REST
              Framework. This allows me to develop complete, end-to-end
              solutions, including authentication systems, API integrations, and
              data-driven features.
            </p>
          </div>
          <div className="about-card w-full p-4 sm:p-5 md:p-6 rounded-xl backdrop-blur-lg bg-white/0 border border-blue-300/20 ">
            <p className="card-text">
              I am passionate about modern innovation and continuously explore
              new tools, design trends, and technologies to create impactful and
              scalable applications. My goal is to build products that are
              efficient, visually engaging, and centered around real user needs.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
