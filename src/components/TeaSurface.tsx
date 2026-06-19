import { useTeaStore } from '@/store/useTeaStore'
import { TEA_CONFIGS } from '@/config/teaConfig'
import { useFrame } from '@react-three/fiber'
import { useRef, useMemo } from 'react'
import * as THREE from 'three'

export default function TeaSurface() {
  const teaType = useTeaStore((s) => s.teaType)
  const config = TEA_CONFIGS[teaType]

  const materialRef = useRef<THREE.MeshPhysicalMaterial>(null)
  const targetColor = useMemo(() => new THREE.Color(config.teaColor), [config.teaColor])
  const targetEmissive = useMemo(() => new THREE.Color(config.teaColor).multiplyScalar(0.15), [config.teaColor])

  useFrame((_, delta) => {
    if (materialRef.current) {
      materialRef.current.color.lerp(targetColor, delta * 3)
      materialRef.current.emissive.lerp(targetEmissive, delta * 3)
      materialRef.current.opacity = THREE.MathUtils.lerp(
        materialRef.current.opacity,
        config.teaOpacity,
        delta * 3
      )
    }
  })

  const rimRadius = 0.58
  const teaY = 1.28

  return (
    <mesh
      position={[0, teaY - 0.75, 0]}
      rotation={[-Math.PI / 2, 0, 0]}
    >
      <circleGeometry args={[rimRadius * 0.93, 64]} />
      <meshPhysicalMaterial
        ref={materialRef}
        color={config.teaColor}
        emissive={config.teaColor}
        emissiveIntensity={0.15}
        transparent
        opacity={config.teaOpacity}
        roughness={0.08}
        metalness={0.0}
        transmission={0.2}
        thickness={0.5}
        side={THREE.DoubleSide}
        envMapIntensity={0.6}
        clearcoat={0.8}
        clearcoatRoughness={0.1}
        ior={1.33}
      />
    </mesh>
  )
}
