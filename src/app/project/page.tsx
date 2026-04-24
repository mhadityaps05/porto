"use client"
import React, { useState, useEffect, useRef } from "react"
import gsap from "gsap"

const categories = [
  "All",
  "Interactive Experiences",
  "Creative Development",
  "Web Applications",
  "UI/UX Design",
]

// Default projects as fallback when API is not available
const defaultProjects = [
  {
    id: 1,
    category: "Web Applications",
    image: "/project_img/project_1.png",
    githubLink: "https://github.com/mhadityaps05/Reality-Reads",
    title: "Reality Reads",
    highlight: "Featured App",
    description:
      "A modern platform for discovering and reading immersive digital literature with a seamless user experience.",
    tools: ["React", "Next.js", "Tailwind CSS"],
  },
  {
    id: 2,
    category: "Interactive Experiences",
    image: "/project_img/project_2.png",
    githubLink: "https://github.com/mhadityaps05/easypick",
    title: "EasyPick",
    highlight: "Award Winning",
    description:
      "An intuitive selection tool designed to streamline decision making using beautiful physics-based animations.",
    tools: ["GSAP", "Three.js", "WebGL"],
  },
  {
    id: 3,
    category: "Creative Development",
    image: "/project_img/project_3.png",
    githubLink: "https://github.com/mhadityaps05/JOLLYCAT",
    title: "JOLLYCAT",
    highlight: "10k+ Users",
    description:
      "A playful, interactive cat adoption platform featuring engaging micro-interactions and smooth transitions.",
    tools: ["TypeScript", "Framer Motion", "Supabase"],
  },
  {
    id: 4,
    category: "UI/UX Design",
    image: "/project_img/project_4.png",
    githubLink: "https://github.com/mhadityaps05/websecurity",
    title: "WebSecurity Pro",
    highlight: "Enterprise Grade",
    description:
      "A comprehensive dashboard for monitoring web vulnerabilities, focused on delivering clear real-time analytics.",
    tools: ["Figma", "React", "D3.js"],
  },
  {
    id: 5,
    category: "Web Applications",
    image: "/project_img/project_5.png",
    githubLink: "https://github.com/yourusername/project5",
    title: "E-Commerce OS",
    highlight: "High Performance",
    description:
      "A headless e-commerce solution built for speed, SEO, and massive scalability to handle holiday traffic.",
    tools: ["Next.js", "GraphQL", "Stripe"],
  },
]

export default function Project() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [projectsData, setProjectsData] = useState(defaultProjects)
  const [filteredProjects, setFilteredProjects] = useState(defaultProjects)
  const [loading, setLoading] = useState(true)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    try {
      // Fetch from Django backend
      const res = await fetch("http://127.0.0.1:8000/api/projects/")
      if (res.ok) {
        const data = await res.json()
        if (data.length > 0) {
          // Transform Django response to match our format
          const transformed = data.map((p: any) => ({
            id: p.id,
            title: p.title,
            category: p.category,
            image: p.image,
            githubLink: p.github_link,
            highlight: p.highlight,
            description: p.description,
            tools: p.tools || [],
          }))
          setProjectsData(transformed)
          setFilteredProjects(transformed)
        }
      }
    } catch (error) {
      console.log("Using default projects")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // Filter logic
    const newProjects =
      activeCategory === "All"
        ? projectsData
        : projectsData.filter((p) => p.category === activeCategory)

    // Animate out
    if (containerRef.current) {
      gsap.to(containerRef.current.children, {
        opacity: 0,
        y: 20,
        duration: 0.3,
        stagger: 0.05,
        ease: "power2.in",
        onComplete: () => {
          setFilteredProjects(newProjects)
        },
      })
    }
  }, [activeCategory, projectsData])

  useEffect(() => {
    // Animate in when filteredProjects change
    if (containerRef.current) {
      gsap.fromTo(
        containerRef.current.children,
        {
          opacity: 0,
          y: 20,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: "power3.out",
        },
      )
    }
  }, [filteredProjects])

  return (
    <div
      id="project"
      className="bg-black w-full min-h-screen py-32 text-white relative"
    >
      {/* Background aesthetic blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[10%] left-[5%] w-[40vw] h-[40vw] bg-blue-600/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[10%] right-[5%] w-[30vw] h-[30vw] bg-indigo-600/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-10 lg:px-15">
        <div className="text-5xl sm:text-6xl lg:text-8xl font-black mb-12 tracking-tighter text-white">
          Selected Works
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-3 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 sm:px-6 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 backdrop-blur-md border ${
                activeCategory === category
                  ? "bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.3)] scale-105"
                  : "bg-white/5 text-gray-400 border-white/10 hover:bg-white/10 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
        >
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  )
}

function ProjectCard({ project }: { project: any }) {
  return (
    <div className="group relative rounded-[2rem] bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden hover:border-white/20 hover:bg-white/10 transition-all duration-500 flex flex-col h-full shadow-2xl">
      {/* Image Container */}
      <div className="relative aspect-[4/3] sm:aspect-video w-full overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />

        {/* Highlight Badge */}
        <div className="absolute top-5 left-5 bg-black/40 backdrop-blur-md border border-white/20 text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider py-1.5 px-4 rounded-full shadow-lg">
          {project.highlight}
        </div>
      </div>

      {/* Content Container */}
      <div className="p-6 sm:p-8 flex flex-col flex-grow relative z-10 -mt-12 sm:-mt-16">
        <div className="flex justify-between items-end mb-4">
          <div>
            <div className="text-blue-300 text-[10px] sm:text-xs font-semibold uppercase tracking-widest mb-1 sm:mb-2 drop-shadow-md">
              {project.category}
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white drop-shadow-lg">
              {project.title}
            </h3>
          </div>

          <a
            href={project.githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white text-white hover:text-black p-3 sm:p-4 rounded-full transition-all duration-300 shadow-xl"
            title="View on GitHub"
          >
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6"
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.26.82-.58 0-.287-.01-1.05-.015-2.06-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.082-.73.082-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.468-2.38 1.235-3.22-.123-.3-.535-1.52.117-3.16 0 0 1.008-.322 3.3 1.23.96-.267 1.98-.4 3-.405 1.02.005 2.04.138 3 .405 2.29-1.552 3.297-1.23 3.297-1.23.653 1.64.24 2.86.118 3.16.768.84 1.233 1.91 1.233 3.22 0 4.61-2.804 5.62-5.476 5.92.43.37.824 1.102.824 2.22 0 1.602-.015 2.894-.015 3.287 0 .322.216.698.83.578C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
          </a>
        </div>

        <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-8 flex-grow">
          {project.description}
        </p>

        {/* Tools */}
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tools.map((tool: string) => (
            <span
              key={tool}
              className="px-3 py-1 bg-black/40 border border-white/10 text-gray-300 text-[10px] sm:text-xs font-medium rounded-lg backdrop-blur-md"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
