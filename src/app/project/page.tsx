"use client"
import React, { useState } from "react"

export default function Project() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const projects = [
    {
      id: 1,
      image: "/project_img/project_1.png",
      githubLink: "https://github.com/mhadityaps05/Reality-Reads",
      title: "Project 1",
    },
    {
      id: 2,
      image: "/project_img/project_2.png",
      githubLink: "https://github.com/mhadityaps05/easypick",
      title: "Project 2",
    },
    {
      id: 3,
      image: "/project_img/project_3.png",
      githubLink: "https://github.com/mhadityaps05/JOLLYCAT",
      title: "Project 3",
    },
    {
      id: 4,
      image: "/project_img/project_4.png",
      githubLink: "https://github.com/mhadityaps05/websecurity",
      title: "Project 4",
    },
    {
      id: 5,
      image: "/project_img/project_5.png",
      githubLink: "https://github.com/yourusername/project5",
      title: "Project 5",
    },
    {
      id: 6,
      image: "/project_img/project_6.png",
      githubLink: "https://github.com/yourusername/project6",
      title: "Project 6",
    },
  ]

  return (
    <div className="bg-white w-full h-auto">
      <div className="text-4xl sm:text-6xl lg:text-8xl text-black pl-5 sm:pl-10 lg:pl-15 pb-5 pt-10 sm:pt-0">
        My Project
      </div>

      <div className="p-5 sm:p-10 lg:p-15">
        {/* Mobile: 1 column, Desktop: 2 columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-30">
          {/* Left Column - for desktop */}
          <div className="grid gap-10 lg:gap-30">
            {projects.slice(0, 3).map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                hoveredIndex={hoveredIndex}
                setHoveredIndex={setHoveredIndex}
              />
            ))}
          </div>

          {/* Right Column - for desktop */}
          <div className="grid gap-10 lg:gap-30 lg:pt-30">
            {projects.slice(3, 6).map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                hoveredIndex={hoveredIndex}
                setHoveredIndex={setHoveredIndex}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// Component untuk card project
function ProjectCard({
  project,
  hoveredIndex,
  setHoveredIndex,
}: {
  project: any
  hoveredIndex: number | null
  setHoveredIndex: (id: number | null) => void
}) {
  return (
    <div
      className="relative group cursor-pointer w-full"
      onMouseEnter={() => setHoveredIndex(project.id)}
      onMouseLeave={() => setHoveredIndex(null)}
    >
      <img
        className={`border rounded-2xl w-full h-auto aspect-square object-cover shadow-2xl transition-all duration-300 group-hover:scale-105 ${
          hoveredIndex === project.id ? "blur-sm" : "blur-0"
        }`}
        src={project.image}
        alt={project.title}
      />

      {/* Button appears on hover */}
      <div
        className={`absolute inset-0 rounded-2xl transition-all duration-300 flex items-center justify-center ${
          hoveredIndex === project.id
            ? "opacity-100"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <a
          href={project.githubLink}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 sm:py-3 sm:px-6 rounded-lg transition-all duration-300 transform hover:scale-110 shadow-lg flex items-center gap-2 text-sm sm:text-base"
        >
          <svg
            className="w-4 h-4 sm:w-5 sm:h-5"
            fill="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.26.82-.58 0-.287-.01-1.05-.015-2.06-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.082-.73.082-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.468-2.38 1.235-3.22-.123-.3-.535-1.52.117-3.16 0 0 1.008-.322 3.3 1.23.96-.267 1.98-.4 3-.405 1.02.005 2.04.138 3 .405 2.29-1.552 3.297-1.23 3.297-1.23.653 1.64.24 2.86.118 3.16.768.84 1.233 1.91 1.233 3.22 0 4.61-2.804 5.62-5.476 5.92.43.37.824 1.102.824 2.22 0 1.602-.015 2.894-.015 3.287 0 .322.216.698.83.578C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z" />
          </svg>
          View on GitHub
        </a>
      </div>
    </div>
  )
}
