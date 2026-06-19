import { useTeaStore } from '@/store/useTeaStore'
import { TEA_CONFIGS } from '@/config/teaConfig'
import { useFrame } from '@react-three/fiber'
import { useRef, useMemo } from 'react'
import * as THREE from 'three'

function CupBody() {
  const teaType = useTeaStore((s) => s.teaType)
  const config = TEA_CONFIGS[teaType]

  const geometry = useMemo(() => {
    const profile = [
      new THREE.Vector2(0.00, 0.00),
      new THREE.Vector2(0.40, 0.00),
      new THREE.Vector2(0.41, 0.02),
      new THREE.Vector2(0.43, 0.08),
      new THREE.Vector2(0.46, 0.20),
      new THREE.Vector2(0.50, 0.40),
      new THREE.Vector2(0.54, 0.60),
      new THREE.Vector2(0.57, 0.80),
      new THREE.Vector2(0.60, 1.00),
      new THREE.Vector2(0.62, 1.15),
      new THREE.Vector2(0.64, 1.30),
      new THREE.Vector2(0.65, 1.40),
      new THREE.Vector2(0.66, 1.44),
      new THREE.Vector2(0.67, 1.47),
      new THREE.Vector2(0.67, 1.50),
      new THREE.Vector2(0.60, 1.50),
      new THREE.Vector2(0.59, 1.48),
      new THREE.Vector2(0.58, 1.44),
      new THREE.Vector2(0.56, 1.35),
      new THREE.Vector2(0.54, 1.25),
      new THREE.Vector2(0.51, 1.10),
      new THREE.Vector2(0.48, 0.90),
      new THREE.Vector2(0.45, 0.70),
      new THREE.Vector2(0.42, 0.50),
      new THREE.Vector2(0.40, 0.35),
      new THREE.Vector2(0.38, 0.20),
      new THREE.Vector2(0.37, 0.10),
      new THREE.Vector2(0.36, 0.05),
      new THREE.Vector2(0.36, 0.03),
      new THREE.Vector2(0.00, 0.03),
    ]

    const geo = new THREE.LatheGeometry(profile, 64)
    geo.computeVertexNormals()
    return geo
  }, [])

  const materialRef = useRef<THREE.MeshPhysicalMaterial>(null)
  const targetColor = useMemo(() => new THREE.Color(config.cupColor), [config.cupColor])

  useFrame((_, delta) => {
    if (materialRef.current) {
      materialRef.current.color.lerp(targetColor, delta * 3)
      materialRef.current.roughness = THREE.MathUtils.lerp(
        materialRef.current.roughness,
        config.cupRoughness,
        delta * 3
      )
      materialRef.current.metalness = THREE.MathUtils.lerp(
        materialRef.current.metalness,
        config.cupMetalness,
        delta * 3
      )
    }
  })

  return (
    <mesh geometry={geometry} castShadow receiveShadow>
      <meshPhysicalMaterial
        ref={materialRef}
        color={config.cupColor}
        roughness={config.cupRoughness}
        metalness={config.cupMetalness}
        clearcoat={config.cupClearcoat}
        clearcoatRoughness={0.1}
        side={THREE.DoubleSide}
        envMapIntensity={0.5}
      />
    </mesh>
  )
}

function CupHandle() {
  const teaType = useTeaStore((s) => s.teaType)
  const config = TEA_CONFIGS[teaType]

  const { curve, geometry } = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.64, 1.18, 0),
      new THREE.Vector3(0.80, 1.12, 0),
      new THREE.Vector3(0.90, 0.90, 0),
      new THREE.Vector3(0.85, 0.65, 0),
      new THREE.Vector3(0.70, 0.45, 0),
      new THREE.Vector3(0.56, 0.38, 0),
    ])
    const geometry = new THREE.TubeGeometry(curve, 32, 0.045, 12, false)
    return { curve, geometry }
  }, [])

  const materialRef = useRef<THREE.MeshPhysicalMaterial>(null)
  const targetColor = useMemo(() => new THREE.Color(config.cupColor), [config.cupColor])

  useFrame((_, delta) => {
    if (materialRef.current) {
      materialRef.current.color.lerp(targetColor, delta * 3)
    }
  })

  return (
    <mesh geometry={geometry} castShadow>
      <meshPhysicalMaterial
        ref={materialRef}
        color={config.cupColor}
        roughness={config.cupRoughness}
        metalness={config.cupMetalness}
        clearcoat={config.cupClearcoat}
        clearcoatRoughness={0.1}
        envMapIntensity={0.5}
      />
    </mesh>
  )
}

function CupSaucer() {
  const teaType = useTeaStore((s) => s.teaType)
  const config = TEA_CONFIGS[teaType]

  const geometry = useMemo(() => {
    const profile = [
      new THREE.Vector2(0.00, -0.02),
      new THREE.Vector2(0.50, -0.02),
      new THREE.Vector2(0.70, -0.01),
      new THREE.Vector2(0.85, 0.00),
      new THREE.Vector2(0.90, 0.01),
      new THREE.Vector2(0.92, 0.02),
      new THREE.Vector2(0.91, 0.035),
      new THREE.Vector2(0.88, 0.04),
      new THREE.Vector2(0.70, 0.035),
      new THREE.Vector2(0.50, 0.02),
      new THREE.Vector2(0.00, 0.02),
    ]
    const geo = new THREE.LatheGeometry(profile, 64)
    geo.computeVertexNormals()
    return geo
  }, [])

  const materialRef = useRef<THREE.MeshPhysicalMaterial>(null)
  const targetColor = useMemo(() => new THREE.Color(config.cupColor), [config.cupColor])

  useFrame((_, delta) => {
    if (materialRef.current) {
      materialRef.current.color.lerp(targetColor, delta * 3)
    }
  })

  return (
    <mesh geometry={geometry} receiveShadow>
      <meshPhysicalMaterial
        ref={materialRef}
        color={config.cupColor}
        roughness={config.cupRoughness}
        metalness={config.cupMetalness}
        clearcoat={config.cupClearcoat}
        clearcoatRoughness={0.1}
        envMapIntensity={0.5}
      />
    </mesh>
  )
}

export default function TeaCupModel() {
  return (
    <group position={[0, -0.75, 0]}>
      <CupBody />
      <CupHandle />
      <CupSaucer />
    </group>
  )
}
