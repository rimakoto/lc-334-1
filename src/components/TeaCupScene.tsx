import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment } from '@react-three/drei'
import TeaCupModel from './TeaCupModel'
import TeaSurface from './TeaSurface'
import SteamParticles from './SteamParticles'
import LightingSetup from './LightingSetup'
import MouseTracker from './MouseTracker'
import PostEffects from './PostEffects'
import { Suspense } from 'react'

function SceneContent() {
  return (
    <>
      <LightingSetup />
      <TeaCupModel />
      <TeaSurface />
      <SteamParticles />
      <MouseTracker />
      <PostEffects />
      <OrbitControls
        enablePan={false}
        enableZoom={true}
        minDistance={2}
        maxDistance={6}
        minPolarAngle={Math.PI * 0.1}
        maxPolarAngle={Math.PI * 0.55}
        autoRotate
        autoRotateSpeed={0.3}
        target={[0, 0.1, 0]}
      />
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.77, 0]}
        receiveShadow
      >
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial
          color="#1A1410"
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>
    </>
  )
}

export default function TeaCupScene() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [2.2, 2.0, 2.2], fov: 40, near: 0.1, far: 100 }}
        shadows
        gl={{
          antialias: true,
          toneMapping: 3,
          toneMappingExposure: 1.1,
        }}
        style={{ background: 'linear-gradient(180deg, #1A1410 0%, #2D1F15 50%, #1A1410 100%)' }}
      >
        <Suspense fallback={null}>
          <SceneContent />
        </Suspense>
      </Canvas>
    </div>
  )
}
