"use client"
import { motion } from "framer-motion"
import { ArrowBigDownDash } from "lucide-react"

export default function AnimatedArrow() {
  return (
    <div className="flex justify-center pt-40">
      <motion.div
        animate={{
          y: [0, -15, 0],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="backdrop-blur-lg bg-white/0 border border-blue-300/20 rounded-full p-4 flex justify-center items-center shadow-md"
      >
        <ArrowBigDownDash size={55} color="white" />
      </motion.div>
    </div>
  )
}
