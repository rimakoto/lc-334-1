import { useTeaStore } from '@/store/useTeaStore'
import { TEA_CONFIGS } from '@/config/teaConfig'
import { useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

export default function MouseTracker() {
  const setMousePos3D = useTeaStore((s) => s.setMousePos3D)
  const { raycaster, camera, pointer, gl } = useThree()
  const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.75), [])
  const intersection = useMemo(() => new THREE.Vector3(), [])
  const lastPos = useRef<[number, number, number]>([0, -10, 0])

  useFrame(() => {
    raycaster.setFromCamera(pointer, camera)
    const hit = raycaster.ray.intersectPlane(plane, intersection)
    if (hit) {
      const dist = Math.sqrt(
        intersection.x * intersection.x + intersection.z * intersection.z
      )
      if (dist < 1.2) {
        lastPos.current = [intersection.x, intersection.y, intersection.z]
      } else {
        lastPos.current = [intersection.x, -10, intersection.z]
      }
    } else {
      lastPos.current = [0, -10, 0]
    }
    setMousePos3D(lastPos.current)
  })

  return null
}
