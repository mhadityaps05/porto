"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, useGLTF, useAnimations } from "@react-three/drei"
import { useEffect } from "react"
import * as THREE from "three"

function EmotModel() {
  const { scene, animations } = useGLTF("/ember.glb")
  const { actions } = useAnimations(animations, scene)

  useEffect(() => {
    if (actions) {
      Object.values(actions).forEach((action) => {
        if (action) {
          action.reset()
          action.setLoop(THREE.LoopRepeat, Infinity) // loop terus
          action.fadeIn(0.5) // transisi halus
          action.play()
        }
      })
    }
  }, [actions])

  return <primitive object={scene} scale={1} />
}

export default function Scene() {
  return (
    <Canvas>
      {/* Cahaya */}
      <ambientLight intensity={0.6} />
      <directionalLight position={[1, 50, 240]} intensity={1.2} />

      {/* Model 3D dengan animasi looping */}
      <EmotModel />

      {/* Kontrol interaktif */}
      <OrbitControls />
    </Canvas>
  )
}
