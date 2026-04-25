import React, { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { PerspectiveCamera, useGLTF, useScroll } from '@react-three/drei'

const clamp01 = (value) => THREE.MathUtils.clamp(value, 0, 1)

const TwoForwardRun = () => {
  const cameraRef = useRef()
  const yachtGroupRef = useRef()
  const trailRef = useRef()
  const particlesRef = useRef()
  const scroll = useScroll()
  const { nodes, materials } = useGLTF('/assets/models/yachtTwo.glb')

  const particleGeometry = useMemo(() => {
    const count = 700
    const positions = new Float32Array(count * 3)

    for (let i = 0; i < count; i += 1) {
      const i3 = i * 3
      positions[i3] = (Math.random() - 0.5) * 42
      positions[i3 + 1] = Math.random() * 9 + 0.2
      positions[i3 + 2] = -Math.random() * 320
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return geometry
  }, [])

  useFrame((state, delta) => {
    const t = clamp01(scroll.offset / 0.5)

    if (cameraRef.current) {
      // Forward dolly: mouse scroll drives the camera into the scene.
      cameraRef.current.position.z = THREE.MathUtils.lerp(44, -130, t)
      cameraRef.current.position.y = THREE.MathUtils.lerp(5.7, 3.4, t)
      cameraRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.35) * 0.65
      const lookTargetZ = THREE.MathUtils.lerp(-180, -40, t)
      cameraRef.current.lookAt(0, 1.7, lookTargetZ)
    }

    if (yachtGroupRef.current) {
      // Yacht starts deep in fog and sails toward us.
      yachtGroupRef.current.position.z = THREE.MathUtils.lerp(-260, -18, t)
      yachtGroupRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.55) * 0.95
      yachtGroupRef.current.position.y = 0.15 + Math.sin(state.clock.elapsedTime * 1.2) * 0.12
      yachtGroupRef.current.rotation.y = -Math.PI * 0.62 + Math.sin(state.clock.elapsedTime * 0.4) * 0.05
      yachtGroupRef.current.scale.setScalar(THREE.MathUtils.lerp(0.82, 1.08, t))
    }

    if (trailRef.current?.material) {
      trailRef.current.material.opacity = THREE.MathUtils.lerp(0.08, 0.3, t)
    }

    if (particlesRef.current?.material) {
      particlesRef.current.material.opacity = THREE.MathUtils.lerp(0.14, 0.34, t)
      particlesRef.current.rotation.y += delta * 0.04
    }
  })

  return (
    <>
      <color attach="background" args={['#7f9ab3']} />
      <fog attach="fog" args={['#7f9ab3', 18, 210]} />

      <PerspectiveCamera
        ref={cameraRef}
        rotation={[0, 0, 0]}
        position={[0, 5.7, 44]}
        fov={58}
        near={0.1}
        far={1000}
        makeDefault
      />

      {/* Ocean-like cinematic surface corridor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, -90]} receiveShadow>
        <planeGeometry args={[110, 430, 1, 1]} />
        <meshStandardMaterial color="#56748f" metalness={0.12} roughness={0.46} />
      </mesh>

      <mesh
        ref={trailRef}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.08, -90]}
        renderOrder={4}
      >
        <planeGeometry args={[32, 360, 1, 1]} />
        <meshBasicMaterial
          color="#b8e8ff"
          transparent
          opacity={0.08}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <points ref={particlesRef} geometry={particleGeometry}>
        <pointsMaterial
          color="#d9f4ff"
          size={0.08}
          transparent
          opacity={0.14}
          depthWrite={false}
        />
      </points>

      <group ref={yachtGroupRef} position={[0, 0.15, -260]} rotation={[0, -Math.PI * 0.62, 0]} scale={0.82}>
        <mesh geometry={nodes.boat_1.geometry} material={materials.boatChrome} castShadow />
        <mesh geometry={nodes.boat_2.geometry} material={materials.boatWhite} castShadow />
        <mesh geometry={nodes.boat_3.geometry} material={materials.tik} castShadow />
        <mesh geometry={nodes.boat_4.geometry} material={materials.podushka} castShadow />
        <mesh geometry={nodes.vizor_1.geometry} material={materials.vizorWhite} castShadow />
        <mesh geometry={nodes.vizor_2.geometry} material={materials.vizorChrome} castShadow />
      </group>

      <ambientLight intensity={0.34} color="#d9e7f8" />
      <directionalLight position={[7, 12, 8]} intensity={1.35} color="#ffffff" castShadow />
      <directionalLight position={[-7, 6, -11]} intensity={0.65} color="#8ad6ff" />
      <spotLight position={[0, 17, -30]} intensity={0.5} angle={0.36} penumbra={1} color="#c9f2ff" />
    </>
  )
}

useGLTF.preload('/assets/models/yachtTwo.glb')

export default TwoForwardRun
