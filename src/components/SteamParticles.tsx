import { useTeaStore } from '@/store/useTeaStore'
import { TEA_CONFIGS } from '@/config/teaConfig'
import { useFrame } from '@react-three/fiber'
import { useRef, useMemo } from 'react'
import * as THREE from 'three'

const PARTICLE_COUNT = 320
const CUP_RIM_RADIUS = 0.55
const TEA_SURFACE_Y = 0.53

const vertexShader = `
  attribute float aSize;
  attribute float aOpacity;
  varying float vOpacity;

  void main() {
    vOpacity = aOpacity;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * (250.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`

const fragmentShader = `
  varying float vOpacity;
  uniform vec3 uColor;

  void main() {
    vec2 coord = gl_PointCoord - vec2(0.5);
    float dist = length(coord);
    if (dist > 0.5) discard;
    float alpha = smoothstep(0.5, 0.0, dist);
    alpha = pow(alpha, 1.6) * vOpacity;
    gl_FragColor = vec4(uColor, alpha);
  }
`

interface ParticleData {
  positions: Float32Array
  velocities: Float32Array
  lifetimes: Float32Array
  ages: Float32Array
  sizes: Float32Array
  opacities: Float32Array
  baseVelocities: Float32Array
  phases: Float32Array
  opacityMults: Float32Array
  sizeMults: Float32Array
}

export default function SteamParticles() {
  const teaType = useTeaStore((s) => s.teaType)
  const config = TEA_CONFIGS[teaType]

  const pointsRef = useRef<THREE.Points>(null)
  const materialRef = useRef<THREE.ShaderMaterial>(null)
  const targetColor = useMemo(() => new THREE.Vector3(...config.steamColor), [config.steamColor])

  const particleData = useMemo<ParticleData>(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3)
    const velocities = new Float32Array(PARTICLE_COUNT * 3)
    const lifetimes = new Float32Array(PARTICLE_COUNT)
    const ages = new Float32Array(PARTICLE_COUNT)
    const sizes = new Float32Array(PARTICLE_COUNT)
    const opacities = new Float32Array(PARTICLE_COUNT)
    const baseVelocities = new Float32Array(PARTICLE_COUNT * 3)
    const phases = new Float32Array(PARTICLE_COUNT)
    const opacityMults = new Float32Array(PARTICLE_COUNT)
    const sizeMults = new Float32Array(PARTICLE_COUNT)

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      opacityMults[i] = 0.4 + Math.random() * Math.random() * 1.2
      sizeMults[i] = 0.6 + Math.random() * 0.9
      resetParticle(i, positions, velocities, lifetimes, ages, sizes, opacities, baseVelocities, phases, opacityMults, sizeMults, config)
      ages[i] = Math.random() * lifetimes[i]
    }

    return { positions, velocities, lifetimes, ages, sizes, opacities, baseVelocities, phases, opacityMults, sizeMults }
  }, [])

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(particleData.positions, 3))
    geo.setAttribute('aSize', new THREE.BufferAttribute(particleData.sizes, 1))
    geo.setAttribute('aOpacity', new THREE.BufferAttribute(particleData.opacities, 1))
    return geo
  }, [particleData])

  useFrame((state, delta) => {
    if (!pointsRef.current || !materialRef.current) return

    const mousePos = useTeaStore.getState().mousePos3D
    const currentConfig = TEA_CONFIGS[useTeaStore.getState().teaType]
    const { positions, velocities, lifetimes, ages, sizes, opacities, baseVelocities, phases, opacityMults, sizeMults } = particleData

    const clampedDelta = Math.min(delta, 0.05)
    const time = state.clock.elapsedTime

    const mx = mousePos[0]
    const my = mousePos[1]
    const mz = mousePos[2]
    const mouseActive = my > -5.0

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      ages[i] += clampedDelta

      if (ages[i] >= lifetimes[i]) {
        resetParticle(i, positions, velocities, lifetimes, ages, sizes, opacities, baseVelocities, phases, opacityMults, sizeMults, currentConfig)
        continue
      }

      const lifeRatio = ages[i] / lifetimes[i]
      const heightAboveSurface = Math.max(0, positions[i * 3 + 1] - TEA_SURFACE_Y)
      const heightRatio = Math.min(heightAboveSurface / 2.5, 1)

      const phase = phases[i]
      const om = opacityMults[i]
      const sm = sizeMults[i]

      const turbulenceX = Math.sin(time * (0.7 + sm * 0.3) + phase * 4.1) * 0.0013 * currentConfig.steamSpread
      const turbulenceZ = Math.cos(time * (0.55 + sm * 0.25) + phase * 2.7) * 0.0013 * currentConfig.steamSpread

      const driftX = Math.sin(time * 0.22 + phase * 1.3) * 0.0007 * currentConfig.steamSpread * (0.2 + heightRatio * 0.8)
      const driftZ = Math.cos(time * 0.18 + phase * 1.7) * 0.0007 * currentConfig.steamSpread * (0.2 + heightRatio * 0.8)

      const spinAngle = time * currentConfig.steamSpin * 0.35 + phase * 2.0
      const spinForce = currentConfig.steamSpin * 0.011 * heightRatio
      const spinX = Math.cos(spinAngle) * spinForce
      const spinZ = Math.sin(spinAngle) * spinForce

      const dx = positions[i * 3] - mx
      const dy = positions[i * 3 + 1] - my
      const dz = positions[i * 3 + 2] - mz
      const distToMouse = Math.sqrt(dx * dx + dy * dy + dz * dz)

      let repulseX = 0
      let repulseZ = 0
      let repulseY = 0
      if (distToMouse < 0.9 && mouseActive) {
        const force = Math.pow((0.9 - distToMouse) / 0.9, 2) * 0.16
        const invDist = 1 / Math.max(distToMouse, 0.05)
        repulseX = dx * invDist * force
        repulseZ = dz * invDist * force
        repulseY = Math.max(0, dy) * invDist * force * 0.12
      }

      const spreadAmount = 0.0007 * currentConfig.steamSpread * heightRatio
      const posX = positions[i * 3]
      const posZ = positions[i * 3 + 2]
      const distFromCenter = Math.sqrt(posX * posX + posZ * posZ)
      const spreadX = distFromCenter > 0.01 ? (posX / distFromCenter) * spreadAmount : 0
      const spreadZ = distFromCenter > 0.01 ? (posZ / distFromCenter) * spreadAmount : 0

      const buoyancyDecay = Math.max(0.2, 1 - lifeRatio * 0.55)
      const buoyancy = baseVelocities[i * 3 + 1] * buoyancyDecay

      velocities[i * 3] = baseVelocities[i * 3] + driftX + spinX + repulseX + spreadX + turbulenceX
      velocities[i * 3 + 1] = buoyancy + repulseY
      velocities[i * 3 + 2] = baseVelocities[i * 3 + 2] + driftZ + spinZ + repulseZ + spreadZ + turbulenceZ

      velocities[i * 3] *= 0.965
      velocities[i * 3 + 2] *= 0.965

      positions[i * 3] += velocities[i * 3] * clampedDelta * 60
      positions[i * 3 + 1] += velocities[i * 3 + 1] * clampedDelta * 60
      positions[i * 3 + 2] += velocities[i * 3 + 2] * clampedDelta * 60

      const fadeIn = Math.min(lifeRatio * 5, 1)
      const fadeOut = lifeRatio > 0.45 ? Math.max(0, (1 - lifeRatio) / 0.55) : 1
      const peakOpacity = 0.045
      opacities[i] = fadeIn * fadeOut * peakOpacity * om

      const sizeBase = 7 + lifeRatio * 28
      const sizePulse = 1 + Math.sin(time * (0.3 + sm * 0.1) + phase * 2.3) * 0.18
      sizes[i] = currentConfig.steamSize * sizeBase * sizePulse * sm
    }

    geometry.attributes.position.needsUpdate = true
    geometry.attributes.aSize.needsUpdate = true
    geometry.attributes.aOpacity.needsUpdate = true

    const currentUniformColor = materialRef.current.uniforms.uColor.value as THREE.Vector3
    currentUniformColor.lerp(targetColor, clampedDelta * 3)
  })

  return (
    <points ref={pointsRef} geometry={geometry}>
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{
          uColor: { value: new THREE.Vector3(...config.steamColor) },
        }}
        transparent
        depthWrite={false}
        depthTest={false}
        blending={THREE.NormalBlending}
      />
    </points>
  )
}

function resetParticle(
  i: number,
  positions: Float32Array,
  velocities: Float32Array,
  lifetimes: Float32Array,
  ages: Float32Array,
  sizes: Float32Array,
  opacities: Float32Array,
  baseVelocities: Float32Array,
  phases: Float32Array,
  opacityMults: Float32Array,
  sizeMults: Float32Array,
  cfg: { steamSpeed: number; steamSize: number; steamDensity: number; steamSpin: number; steamSpread: number }
) {
  const angle = Math.random() * Math.PI * 2
  const r = Math.pow(Math.random(), 2.0) * CUP_RIM_RADIUS * 0.6
  positions[i * 3] = Math.cos(angle) * r
  positions[i * 3 + 1] = TEA_SURFACE_Y + Math.random() * 0.025
  positions[i * 3 + 2] = Math.sin(angle) * r

  const speed = cfg.steamSpeed * (0.45 + Math.random() * 0.8)
  baseVelocities[i * 3] = (Math.random() - 0.5) * 0.00025 * cfg.steamSpread
  baseVelocities[i * 3 + 1] = speed * 0.017
  baseVelocities[i * 3 + 2] = (Math.random() - 0.5) * 0.00025 * cfg.steamSpread

  velocities[i * 3] = baseVelocities[i * 3]
  velocities[i * 3 + 1] = baseVelocities[i * 3 + 1]
  velocities[i * 3 + 2] = baseVelocities[i * 3 + 2]

  lifetimes[i] = (3.5 + Math.random() * 3.0) * cfg.steamDensity
  ages[i] = 0
  sizes[i] = cfg.steamSize * (4 + Math.random() * 4) * sizeMults[i]
  opacities[i] = 0
  phases[i] = Math.random() * Math.PI * 2
  opacityMults[i] = 0.35 + Math.random() * Math.random() * 1.3
  sizeMults[i] = 0.55 + Math.random() * 1.0
}
