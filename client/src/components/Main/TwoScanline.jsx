import React, { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame, useThree } from '@react-three/fiber'
import { Edges, PerspectiveCamera, useGLTF, useScroll } from '@react-three/drei'

const SCAN_PADDING = 0.6

const TwoScanline = () => {
  const cameraRef = useRef()
  const scanLineRef = useRef()
  const scanPositionRef = useRef(-2)
  const clippingPlaneRef = useRef(new THREE.Plane(new THREE.Vector3(0, -1, 0), -2))
  const { gl } = useThree()
  const scroll = useScroll()
  const { nodes } = useGLTF('/assets/models/yachtTwo.glb')

  const revealMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: '#d5dce8',
      metalness: 0.35,
      roughness: 0.35,
      clippingPlanes: [clippingPlaneRef.current],
      clipShadows: true,
    })
  }, [])

  const revealMaterialDark = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: '#9ea8ba',
      metalness: 0.65,
      roughness: 0.2,
      clippingPlanes: [clippingPlaneRef.current],
      clipShadows: true,
    })
  }, [])

  const boatBounds = useMemo(() => {
    const geos = [
      nodes.boat_1?.geometry,
      nodes.boat_2?.geometry,
      nodes.boat_3?.geometry,
      nodes.boat_4?.geometry,
      nodes.vizor_1?.geometry,
      nodes.vizor_2?.geometry,
    ].filter(Boolean)

    let minY = Infinity
    let maxY = -Infinity

    geos.forEach((geometry) => {
      geometry.computeBoundingBox()
      const box = geometry.boundingBox
      if (!box) return
      minY = Math.min(minY, box.min.y)
      maxY = Math.max(maxY, box.max.y)
    })

    if (!Number.isFinite(minY) || !Number.isFinite(maxY)) {
      return { minY: -2, maxY: 2 }
    }

    return { minY: minY - SCAN_PADDING, maxY: maxY + SCAN_PADDING }
  }, [nodes])

  useEffect(() => {
    const prev = gl.localClippingEnabled
    gl.localClippingEnabled = true
    scanPositionRef.current = boatBounds.minY
    clippingPlaneRef.current.constant = boatBounds.minY
    return () => {
      gl.localClippingEnabled = prev
    }
  }, [boatBounds, gl])

  useFrame((_, delta) => {
    const targetScan =
      boatBounds.minY + (boatBounds.maxY - boatBounds.minY) * scroll.offset
    // Gentle interpolation keeps wheel input responsive without jitter.
    scanPositionRef.current = THREE.MathUtils.lerp(
      scanPositionRef.current,
      targetScan,
      Math.min(1, delta * 10)
    )

    clippingPlaneRef.current.constant = scanPositionRef.current

    if (scanLineRef.current) {
      scanLineRef.current.position.y = scanPositionRef.current
    }
  })

  return (
    <>
      <PerspectiveCamera
        ref={cameraRef}
        rotation={[0, 0, 0]}
        position={[0, 6, 22]}
        fov={70}
        near={0.1}
        far={1000}
        makeDefault
      />

      <group position={[-2.8, -1.8, 0]} rotation={[0, -Math.PI * 0.62, 0]}>
        <mesh geometry={nodes.boat_1.geometry} material={revealMaterialDark} />
        <mesh geometry={nodes.boat_2.geometry} material={revealMaterial} />
        <mesh geometry={nodes.boat_3.geometry} material={revealMaterialDark} />
        <mesh geometry={nodes.boat_4.geometry} material={revealMaterial} />
        <mesh geometry={nodes.vizor_1.geometry} material={revealMaterial} />
        <mesh geometry={nodes.vizor_2.geometry} material={revealMaterialDark} />

        <mesh geometry={nodes.boat_2.geometry}>
          <meshBasicMaterial transparent opacity={0} />
          <Edges color="#00d9ff" threshold={13} scale={1.01} />
        </mesh>

        <mesh ref={scanLineRef} position={[0, scanPositionRef.current, 0]} renderOrder={20}>
          <planeGeometry args={[12, 0.05]} />
          <meshBasicMaterial
            color="#00eaff"
            transparent
            opacity={0.9}
            depthWrite={false}
            depthTest={false}
          />
        </mesh>
      </group>
    </>
  )
}

useGLTF.preload('/assets/models/yachtTwo.glb')

export default TwoScanline
