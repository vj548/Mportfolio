'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Text } from '@react-three/drei'
import * as THREE from 'three'

interface TechNodesProps {
  categories: { name: string; skills: string[] }[]
}

export default function TechNodes({ categories }: TechNodesProps) {
  const groupRef = useRef<THREE.Group>(null!)

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.getElapsedTime()
    groupRef.current.rotation.y = t * 0.12
    groupRef.current.position.y = Math.sin(t * 0.2) * 0.2
  })

  const baseRadius = 2.5
  const radiusStep = 1.4

  return (
    <group ref={groupRef}>
      {categories.map((cat, catIdx) => {
        const radius = baseRadius + catIdx * radiusStep
        return (
          <OrbitalRing
            key={cat.name}
            category={cat}
            radius={radius}
          />
        )
      })}
    </group>
  )
}

function OrbitalRing({
  category,
  radius,
}: {
  category: { name: string; skills: string[] }
  radius: number
}) {
  const ringRef = useRef<THREE.Mesh>(null!)

  const skillCount = category.skills.length
  const positions = useMemo(() => {
    const pos: [number, number, number][] = []
    for (let i = 0; i < skillCount; i++) {
      const angle = (i / skillCount) * Math.PI * 2 - Math.PI / 2
      pos.push([
        Math.cos(angle) * radius,
        0,
        Math.sin(angle) * radius,
      ])
    }
    return pos
  }, [skillCount, radius])

  return (
    <group>
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[radius - 0.02, radius + 0.02, 64]} />
        <meshBasicMaterial
          color="#00d4ff"
          transparent
          opacity={0.08}
          side={THREE.DoubleSide}
        />
      </mesh>

      {positions.map((pos, i) => (
        <SkillNode
          key={i}
          position={pos}
          name={category.skills[i]}
          radius={radius}
          angle={(i / skillCount) * Math.PI * 2 - Math.PI / 2}
        />
      ))}

      <Text
        position={[0, -radius - 0.6, 0]}
        fontSize={0.25}
        color="#00d4ff"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.15}
      >
        {category.name}
      </Text>
    </group>
  )
}

function SkillNode({
  position,
  name,
  radius,
  angle,
}: {
  position: [number, number, number]
  name: string
  radius: number
  angle: number
}) {
  const groupRef = useRef<THREE.Group>(null!)
  const startAngle = useRef(angle)

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.getElapsedTime()
    const currentAngle = startAngle.current + t * 0.08
    groupRef.current.position.x = Math.cos(currentAngle) * radius
    groupRef.current.position.z = Math.sin(currentAngle) * radius
    groupRef.current.position.y = Math.sin(t * 0.6 + startAngle.current * 2) * 0.15

    const pulse = Math.sin(t * 0.8 + startAngle.current) * 0.15 + 1
    groupRef.current.scale.setScalar(pulse)
  })

  return (
    <group ref={groupRef} position={position}>
      <mesh>
        <sphereGeometry args={[0.18, 16, 16]} />
        <meshBasicMaterial color="#00d4ff" transparent opacity={0.7} />
      </mesh>
      <Text
        position={[0, 0.45, 0]}
        fontSize={0.2}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        {name}
      </Text>
    </group>
  )
}
