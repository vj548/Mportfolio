'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function AICore() {
  const meshRef = useRef<THREE.Mesh>(null!)
  const glowRef = useRef<THREE.Mesh>(null!)

  useFrame((state) => {
    if (!meshRef.current || !glowRef.current) return
    const t = state.clock.getElapsedTime()

    meshRef.current.rotation.x = t * 0.2
    meshRef.current.rotation.y = t * 0.3
    meshRef.current.scale.setScalar(1 + Math.sin(t * 2) * 0.05)

    glowRef.current.scale.setScalar(1 + Math.sin(t * 1.5) * 0.1)
    const mat = glowRef.current.material as THREE.MeshBasicMaterial
    mat.opacity = 0.3 + Math.sin(t * 2) * 0.15
  })

  return (
    <group>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1, 2]} />
        <meshBasicMaterial color="#00d4ff" wireframe />
      </mesh>
      <mesh ref={glowRef}>
        <sphereGeometry args={[1.5, 32, 32]} />
        <meshBasicMaterial
          color="#00d4ff"
          transparent
          opacity={0.3}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  )
}
