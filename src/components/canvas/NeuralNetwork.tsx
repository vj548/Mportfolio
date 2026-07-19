'use client'

import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface NeuralNetworkProps {
  nodeCount?: number
  connectionDistance?: number
  rotationSpeed?: number
  scale?: number
  color?: string
  opacity?: number
  pulseIntensity?: number
}

interface NodeData {
  ox: number
  oy: number
  oz: number
  phase: number
}

export default function NeuralNetwork({
  nodeCount = 50,
  connectionDistance = 2.8,
  rotationSpeed = 0.15,
  scale = 1,
  color = '#00d4ff',
  opacity = 0.6,
  pulseIntensity = 0,
}: NeuralNetworkProps) {
  const groupRef = useRef<THREE.Group>(null!)
  const nodesRef = useRef<THREE.InstancedMesh>(null!)

  const { nodeDataArray, edges } = useMemo(() => {
    const pos: number[] = []
    const nodes: NodeData[] = []
    for (let i = 0; i < nodeCount; i++) {
      const radius = 3 + Math.random() * 3.5
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      pos.push(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.sin(phi) * Math.sin(theta),
        radius * Math.cos(phi)
      )
      nodes.push({
        ox: pos[i * 3],
        oy: pos[i * 3 + 1],
        oz: pos[i * 3 + 2],
        phase: Math.random() * Math.PI * 2,
      })
    }

    const pairs: { i: number; j: number }[] = []
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dx = pos[i * 3] - pos[j * 3]
        const dy = pos[i * 3 + 1] - pos[j * 3 + 1]
        const dz = pos[i * 3 + 2] - pos[j * 3 + 2]
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz)
        if (dist < connectionDistance && pairs.length < 80) {
          pairs.push({ i, j })
        }
      }
    }

    return { nodeDataArray: nodes, edges: pairs }
  }, [nodeCount, connectionDistance])

  const dummy = useMemo(() => new THREE.Object3D(), [])

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.getElapsedTime()

    groupRef.current.rotation.x = Math.sin(t * 0.15) * 0.15
    groupRef.current.rotation.y = t * rotationSpeed * 0.5

    if (pulseIntensity > 0) {
      const pulse = Math.sin(t * 1.5) * pulseIntensity * 0.2 + 1
      groupRef.current.scale.setScalar(scale * pulse)
    } else {
      groupRef.current.scale.setScalar(scale)
    }

    if (nodesRef.current) {
      const baseScale = 0.07
      for (let i = 0; i < nodeCount; i++) {
        const d = nodeDataArray[i]
        dummy.position.set(
          d.ox + Math.sin(t * 0.5 + d.phase) * 0.35,
          d.oy + Math.cos(t * 0.7 + d.phase) * 0.35,
          d.oz + Math.sin(t * 0.3 + d.phase * 1.3) * 0.35
        )
        dummy.scale.setScalar(baseScale)
        dummy.updateMatrix()
        nodesRef.current.setMatrixAt(i, dummy.matrix)
      }
      nodesRef.current.instanceMatrix.needsUpdate = true
    }
  })

  return (
    <group ref={groupRef}>
      <instancedMesh
        ref={nodesRef}
        args={[undefined, undefined, nodeCount]}
      >
        <sphereGeometry args={[1, 12, 12]} />
        <meshBasicMaterial color={color} transparent opacity={opacity} />
      </instancedMesh>

      {edges.map((edge, idx) => (
        <EdgeLine
          key={idx}
          nodeDataArray={nodeDataArray}
          edge={edge}
          color={color}
          opacity={opacity * 0.2}
        />
      ))}
    </group>
  )
}

function EdgeLine({
  nodeDataArray,
  edge,
  color,
  opacity,
}: {
  nodeDataArray: NodeData[]
  edge: { i: number; j: number }
  color: string
  opacity: number
}) {
  const ref = useRef<THREE.Line>(null!)

  const { mat, geometry } = useMemo(() => {
    const m = new THREE.LineBasicMaterial({
      color,
      transparent: true,
      opacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const g = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(),
      new THREE.Vector3(),
    ])
    return { mat: m, geometry: g }
  }, [color, opacity])

  const line = useMemo(() => new THREE.Line(geometry, mat), [geometry, mat])

  useFrame((state) => {
    if (!ref.current) return
    const t = state.clock.getElapsedTime()
    const d1 = nodeDataArray[edge.i]
    const d2 = nodeDataArray[edge.j]
    const pos = ref.current.geometry.attributes.position.array as Float32Array

    pos[0] = d1.ox + Math.sin(t * 0.5 + d1.phase) * 0.35
    pos[1] = d1.oy + Math.cos(t * 0.7 + d1.phase) * 0.35
    pos[2] = d1.oz + Math.sin(t * 0.3 + d1.phase * 1.3) * 0.35
    pos[3] = d2.ox + Math.sin(t * 0.5 + d2.phase) * 0.35
    pos[4] = d2.oy + Math.cos(t * 0.7 + d2.phase) * 0.35
    pos[5] = d2.oz + Math.sin(t * 0.3 + d2.phase * 1.3) * 0.35
    ref.current.geometry.attributes.position.needsUpdate = true
  })

  return <primitive ref={ref} object={line} />
}
