import Homepage from "@/Home/page"
import Aboutme from "./About/page"
import Skill from "./Skill/page"
import Project from "./project/page"
import Footer from "./footer/page"
import Loader from "@/components/Loader/Loader"

export default function page() {
  return (
    <div className="relative min-h-screen w-full bg-black overflow-x-hidden">
      <Loader />
      <Homepage />
      <Aboutme />
      <Skill />
      <Project />
      <Footer />
    </div>
  )
}
