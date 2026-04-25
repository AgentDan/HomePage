import React, { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { useFrame } from '@react-three/fiber'
import { Edges, PerspectiveCamera, useGLTF } from '@react-three/drei'

const SCAN_PADDING = 0.5

const hologramVertexShader = `
  varying vec3 vPosition;

  void main() {
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const hologramFragmentShader = `
  uniform float scan;
  uniform float bandWidth;
  varying vec3 vPosition;

  void main() {
    if (vPosition.y > scan) discard;

    float band = 1.0 - smoothstep(0.0, bandWidth, abs(scan - vPosition.y));
    vec3 baseColor = vec3(0.0, 0.72, 1.0);
    vec3 glowColor = vec3(0.1, 0.95, 1.0);
    vec3 finalColor = mix(baseColor, glowColor, band);
    float alpha = 0.32 + band * 0.5;

    gl_FragColor = vec4(finalColor, alpha);
  }
`

const HologramPart = ({ geometry, uniforms }) => (
  <mesh geometry={geometry}>
    <shaderMaterial
      transparent
      depthWrite={false}
      blending={THREE.AdditiveBlending}
      uniforms={uniforms}
      vertexShader={hologramVertexShader}
      fragmentShader={hologramFragmentShader}
    />
  </mesh>
)

const TwoHologramScan = () => {
  const cameraRef = useRef()
  const scanLineRef = useRef()
  const wheelProgressRef = useRef(0)
  const lastWheelInputTimeRef = useRef(0)
  const { nodes } = useGLTF('/assets/models/yachtTwo.glb')

  const uniforms = useMemo(
    () => ({
      scan: { value: -2 },
      bandWidth: { value: 0.18 },
    }),
    []
  )

  const scanRange = useMemo(() => {
    const geos = [
      nodes.boat_1?.geometry,
      nodes.boat_2?.geometry,
      nodes.boat_3?.geometry,
      nodes.boat_4?.geometry,
      nodes.vizor_1?.geometry,
      nodes.vizor_2?.geometry,
      nodes.panel_1?.geometry,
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

    return {
      minY: minY - SCAN_PADDING,
      maxY: maxY + SCAN_PADDING,
    }
  }, [nodes])

  useEffect(() => {
    uniforms.scan.value = scanRange.minY
    wheelProgressRef.current = 0
    lastWheelInputTimeRef.current = 0

    const onWheel = (event) => {
      const next = wheelProgressRef.current + event.deltaY * 0.0009
      wheelProgressRef.current = THREE.MathUtils.clamp(next, 0, 1)
      lastWheelInputTimeRef.current = performance.now()
    }

    window.addEventListener('wheel', onWheel, { passive: true })
    return () => window.removeEventListener('wheel', onWheel)
  }, [scanRange, uniforms])

  useFrame((state, delta) => {
    const now = performance.now()
    const hasRecentWheelInput = now - lastWheelInputTimeRef.current < 1200
    const autoProgress = (Math.sin(state.clock.elapsedTime * 1.2) + 1) * 0.5
    const drivingProgress = hasRecentWheelInput ? wheelProgressRef.current : autoProgress

    const targetScan = THREE.MathUtils.lerp(
      scanRange.minY,
      scanRange.maxY,
      drivingProgress
    )
    uniforms.scan.value = THREE.MathUtils.lerp(
      uniforms.scan.value,
      targetScan,
      Math.min(1, delta * 10)
    )

    if (scanLineRef.current) {
      scanLineRef.current.position.y = uniforms.scan.value
    }
  })

  return (
    <>
      <PerspectiveCamera
        ref={cameraRef}
        rotation={[0, 0, 0]}
        position={[0, 7, 22]}
        fov={70}
        near={0.1}
        far={1000}
        makeDefault
      />

      <group position={[-2.8, -1.8, 0]} rotation={[0, -Math.PI * 0.62, 0]}>
        <HologramPart geometry={nodes.boat_1.geometry} uniforms={uniforms} />
        <HologramPart geometry={nodes.boat_2.geometry} uniforms={uniforms} />
        <HologramPart geometry={nodes.boat_3.geometry} uniforms={uniforms} />
        <HologramPart geometry={nodes.boat_4.geometry} uniforms={uniforms} />
        <HologramPart geometry={nodes.vizor_1.geometry} uniforms={uniforms} />
        <HologramPart geometry={nodes.vizor_2.geometry} uniforms={uniforms} />
        <HologramPart geometry={nodes.panel_1.geometry} uniforms={uniforms} />

        <mesh geometry={nodes.boat_2.geometry}>
          <meshBasicMaterial transparent opacity={0} />
          <Edges color="#00f5ff" threshold={15} scale={1.01} />
        </mesh>

        <mesh geometry={nodes.vizor_1.geometry}>
          <meshBasicMaterial transparent opacity={0} />
          <Edges color="#00f5ff" threshold={12} scale={1.01} />
        </mesh>

        <mesh ref={scanLineRef} position={[0, scanRange.minY, 0]} renderOrder={30}>
          <planeGeometry args={[12, 0.04]} />
          <meshBasicMaterial
            color="#00f5ff"
            transparent
            opacity={1}
            depthWrite={false}
            depthTest={false}
          />
        </mesh>
      </group>
    </>
  )
}

useGLTF.preload('/assets/models/yachtTwo.glb')

export default TwoHologramScan
