import Homepage from "@/Home/page"
import Aboutme from "./About/page"
import Skill from "./Skill/page"
import Project from "./project/page"
import Footer from "./footer/page"
export default function page() {
  return (
    <div className="relative min-h-screen w-screen bg-black overflow-x-hidden">
      <Homepage />
      <Aboutme />
      <Skill />
      <Project />
      <Footer />
    </div>
  )
}
