"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, useGLTF, useAnimations } from "@react-three/drei"
import { Suspense, useEffect, useRef, useState } from "react"
import * as THREE from "three"

function AnimatedModel({ mouse }: { mouse: { x: number; y: number } }) {
  const group = useRef<THREE.Group>(null)
  const { scene, animations } = useGLTF("/programmer.glb")
  const { actions } = useAnimations(animations, group)

  useEffect(() => {
    if (actions) {
      const firstAction = Object.values(actions)[0]
      if (firstAction) {
        firstAction.reset().fadeIn(0.5).play()
      }
    }
  }, [actions])

  // animasi rotasi otomatis
  useFrame(() => {
    if (group.current) {
      // rotasi otomatis ke kiri (nilai negatif = ke kiri)
      group.current.rotation.y += -0.002

      // tambahkan sedikit pengaruh dari gerakan mouse
      group.current.rotation.y += mouse.x * 0.02
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        mouse.y * 0.3,
        0.1
      )
    }
  })

  return <primitive ref={group} object={scene} scale={10} />
}

export default function Bg3D() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1
      const y = -(e.clientY / window.innerHeight) * 2 + 1
      setMouse({ x, y })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div className="w-screen h-screen">
      <Canvas camera={{ position: [30, 10, 0], fov: 60 }}>
        <ambientLight intensity={0.6} />

        <Suspense fallback={null}>
          <AnimatedModel mouse={mouse} />
        </Suspense>

        <OrbitControls enableZoom={false} enablePan={false} />
      </Canvas>
    </div>
  )
}
