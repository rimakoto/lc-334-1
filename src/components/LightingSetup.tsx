import { useTeaStore } from '@/store/useTeaStore'
import { TEA_CONFIGS } from '@/config/teaConfig'
import { useFrame } from '@react-three/fiber'
import { useRef, useMemo } from 'react'
import * as THREE from 'three'

export default function LightingSetup() {
  const teaType = useTeaStore((s) => s.teaType)
  const config = TEA_CONFIGS[teaType]
  const mainLightRef = useRef<THREE.PointLight>(null)
  const targetIntensity = useRef(1.8)

  const cupColorObj = useMemo(() => new THREE.Color(config.cupColor), [config.cupColor])

  useFrame((_, delta) => {
    if (mainLightRef.current) {
      targetIntensity.current = 1.8
      mainLightRef.current.intensity = THREE.MathUtils.lerp(
        mainLightRef.current.intensity,
        targetIntensity.current,
        delta * 3
      )
    }
  })

  return (
    <>
      <ambientLight intensity={0.35} color="#FFEEDD" />
      <pointLight
        ref={mainLightRef}
        position={[2, 3, 2]}
        intensity={1.2}
        color="#FFF0E0"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-1.5, 2, -1]} intensity={0.3} color="#D0E0FF" />
      <directionalLight position={[0, 1, 0]} intensity={0.1} color="#FFFFFF" />
      <hemisphereLight
        args={['#FFF5E6', '#2A1A0A', 0.35]}
      />
    </>
  )
}
