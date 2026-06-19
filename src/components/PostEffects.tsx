import { EffectComposer, Vignette, Bloom } from '@react-three/postprocessing'
import { useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'

export default function PostEffects() {
  const bloomRef = useRef<any>(null)
  const targetIntensity = useRef(0.5)

  useFrame((_, delta) => {
    if (bloomRef.current) {
      bloomRef.current.intensity = THREE.MathUtils.lerp(
        bloomRef.current.intensity,
        targetIntensity.current,
        delta * 2
      )
    }
  })

  return (
    <EffectComposer multisampling={0}>
      <Bloom
        ref={bloomRef}
        intensity={0.5}
        luminanceThreshold={0.92}
        luminanceSmoothing={0.85}
        mipmapBlur
        radius={0.75}
      />
      <Vignette
        offset={0.35}
        darkness={0.65}
      />
    </EffectComposer>
  )
}
