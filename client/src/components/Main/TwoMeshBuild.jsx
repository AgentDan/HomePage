import React, { useLayoutEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { PerspectiveCamera, useGLTF, useScroll } from '@react-three/drei'
import gsap from 'gsap'

const SCAN_PADDING = 0.5

const TwoMeshBuild = () => {
  const tl = useRef()
  const cameraRef = useRef()
  const sceneGroupRef = useRef()
  const scanLineRef = useRef()
  const edgeGroupsRef = useRef([])
  const edgeMaterialsRef = useRef([])
  const solidMeshesRef = useRef([])
  const heroLightRef = useRef()
  const fillLightRef = useRef()
  const ambientLightRef = useRef()
  const scroll = useScroll()
  const { nodes } = useGLTF('/assets/models/yachtTwo.glb')

  const parts = useMemo(
    () => [
      { geometry: nodes.boat_1.geometry, color: '#a8b6ca' },
      { geometry: nodes.boat_2.geometry, color: '#dfe6f2' },
      { geometry: nodes.boat_3.geometry, color: '#8e9ab0' },
      { geometry: nodes.boat_4.geometry, color: '#cfd9e8' },
      { geometry: nodes.vizor_1.geometry, color: '#d3deee' },
      { geometry: nodes.vizor_2.geometry, color: '#8b97ad' },
    ],
    [nodes]
  )

  const scanRange = useMemo(() => {
    let minY = Infinity
    let maxY = -Infinity

    parts.forEach(({ geometry }) => {
      geometry.computeBoundingBox()
      const box = geometry.boundingBox
      if (!box) return
      minY = Math.min(minY, box.min.y)
      maxY = Math.max(maxY, box.max.y)
    })

    if (!Number.isFinite(minY) || !Number.isFinite(maxY)) {
      return { minY: -2, maxY: 2 }
    }

    return {
      minY: minY - SCAN_PADDING,
      maxY: maxY + SCAN_PADDING,
    }
  }, [parts])

  useLayoutEffect(() => {
    if (!sceneGroupRef.current || !scanLineRef.current) return

    edgeGroupsRef.current.forEach((group) => {
      if (!group) return
      group.scale.setScalar(0.0001)
    })
    edgeMaterialsRef.current.forEach((material) => {
      if (!material) return
      material.opacity = 0
    })
    solidMeshesRef.current.forEach((mesh) => {
      if (!mesh?.material) return
      mesh.scale.setScalar(0.94)
      mesh.material.opacity = 0
      mesh.material.metalness = 0.1
      mesh.material.roughness = 0.75
    })

    scanLineRef.current.position.y = scanRange.minY
    if (heroLightRef.current) heroLightRef.current.intensity = 0.4
    if (fillLightRef.current) fillLightRef.current.intensity = 0.25
    if (ambientLightRef.current) ambientLightRef.current.intensity = 0.15

    tl.current = gsap.timeline({
      defaults: { ease: 'power2.inOut' },
      paused: true,
    })

    // Stage 1: scanline intro
    tl.current.to(scanLineRef.current.position, {
      y: scanRange.maxY,
      duration: 2.8,
    })

    // Stage 2: blueprint edges
    edgeGroupsRef.current.forEach((group, index) => {
      tl.current.to(
        group.scale,
        {
          x: 1.01,
          y: 1.01,
          z: 1.01,
          duration: 1.2,
        },
        `edges+=${index * 0.08}`
      )
    })
    edgeMaterialsRef.current.forEach((material, index) => {
      tl.current.to(
        material,
        {
          opacity: 1,
          duration: 0.8,
        },
        `edges+=${index * 0.06}`
      )
    })

    // Stage 3/4: wire build to solid reveal
    solidMeshesRef.current.forEach((mesh, index) => {
      if (!mesh?.material) return
      tl.current.to(
        mesh.material,
        {
          opacity: 1,
          duration: 1.7,
        },
        `build+=${index * 0.08}`
      )
      tl.current.to(
        mesh.scale,
        {
          x: 1,
          y: 1,
          z: 1,
          duration: 1.7,
        },
        `build+=${index * 0.08}`
      )
    })

    // Stage 5: blueprint fade out
    edgeMaterialsRef.current.forEach((material, index) => {
      tl.current.to(
        material,
        {
          opacity: 0,
          duration: 0.9,
        },
        `fade+=${index * 0.03}`
      )
    })

    // Stage 6: hero camera move + premium light finish
    tl.current
      .to(
        sceneGroupRef.current.position,
        {
          x: -4,
          y: 5,
          z: 10,
          duration: 3.6,
        },
        'hero'
      )
      .to(
        sceneGroupRef.current.rotation,
        {
          y: Math.PI / 4,
          duration: 3.6,
        },
        'hero'
      )
      .to(
        solidMeshesRef.current.map((mesh) => mesh?.material).filter(Boolean),
        {
          metalness: 0.5,
          roughness: 0.3,
          duration: 1.8,
        },
        'hero+=0.7'
      )
      .to(
        heroLightRef.current,
        {
          intensity: 1.5,
          duration: 1.5,
        },
        'hero'
      )
      .to(
        fillLightRef.current,
        {
          intensity: 0.85,
          duration: 1.5,
        },
        'hero+=0.2'
      )
      .to(
        ambientLightRef.current,
        {
          intensity: 0.3,
          duration: 1.5,
        },
        'hero+=0.4'
      )

    return () => {
      tl.current?.kill()
    }
  }, [scanRange, parts])

  useFrame(() => {
    if (!tl.current) return
    tl.current.seek(scroll.offset * tl.current.duration())
  })

  return (
    <>
      <PerspectiveCamera
        ref={cameraRef}
        rotation={[0, 0, 0]}
        position={[0, 6.2, 22]}
        fov={68}
        near={0.1}
        far={1000}
        makeDefault
      />

      <group ref={sceneGroupRef} position={[-2.8, -1.8, 0]} rotation={[0, -Math.PI * 0.6, 0]}>
        <mesh ref={scanLineRef} position={[0, scanRange.minY, 0]} renderOrder={20}>
          <planeGeometry args={[10, 0.035]} />
          <meshBasicMaterial
            color="#00f4ff"
            transparent
            opacity={0.95}
            depthWrite={false}
            depthTest={false}
          />
        </mesh>

        {parts.map((part, index) => (
          <lineSegments
            key={`edge-${index}`}
            ref={(element) => {
              edgeGroupsRef.current[index] = element
            }}
          >
            <edgesGeometry args={[part.geometry, 12]} />
            <lineBasicMaterial
              ref={(material) => {
                edgeMaterialsRef.current[index] = material
              }}
              color="#00d7ff"
              transparent
              opacity={0}
            />
          </lineSegments>
        ))}

        {parts.map((part, index) => (
          <mesh
            key={`solid-${index}`}
            ref={(element) => {
              solidMeshesRef.current[index] = element
            }}
            geometry={part.geometry}
            scale={[0.96, 0.96, 0.96]}
          >
            <meshStandardMaterial
              color={part.color}
              metalness={0.1}
              roughness={0.75}
              transparent
              opacity={0}
            />
          </mesh>
        ))}
      </group>

      <ambientLight ref={ambientLightRef} intensity={0.15} color="#dce8ff" />
      <directionalLight ref={heroLightRef} position={[5, 10, 5]} intensity={0.4} color="#ffffff" />
      <directionalLight ref={fillLightRef} position={[-8, 6, -4]} intensity={0.25} color="#89d9ff" />
    </>
  )
}

useGLTF.preload('/assets/models/yachtTwo.glb')

export default TwoMeshBuild
