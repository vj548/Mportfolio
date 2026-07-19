'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface BackgroundMorphProps {
  colorTop?: string
  colorBottom?: string
  speed?: number
  complexity?: number
}

export default function BackgroundMorph({
  colorTop = '#001a2e',
  colorBottom = '#000a1a',
  speed = 0.1,
  complexity = 0.3,
}: BackgroundMorphProps) {
  const meshRef = useRef<THREE.Mesh>(null!)

  const geometry = useMemo(() => {
    return new THREE.PlaneGeometry(30, 30, 32, 32)
  }, [])

  useFrame((state) => {
    if (!meshRef.current) return
    const t = state.clock.getElapsedTime() * speed
    const pos = meshRef.current.geometry.attributes.position.array as Float32Array
    for (let i = 0; i < pos.length; i += 3) {
      const x = pos[i]
      const y = pos[i + 1]
      pos[i + 2] =
        Math.sin(x * 0.5 + t) * complexity +
        Math.cos(y * 0.5 + t * 0.7) * complexity * 0.5
    }
    meshRef.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <mesh ref={meshRef} geometry={geometry} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -5]}>
      <meshBasicMaterial
        color={colorTop}
        transparent
        opacity={0.25}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  )
}
