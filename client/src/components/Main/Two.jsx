import React, { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from "@react-three/fiber";
import gsap from "gsap";
import * as THREE from "three";
import { useGLTF, useScroll, PerspectiveCamera } from '@react-three/drei'
import { SCENE_BG } from './sceneTheme.js'

const MASK_ORDER = 10
const CONTOUR_ORDER = 11

const createBackgroundMaskMaterial = (opacity = 0) => new THREE.MeshBasicMaterial({
    color: SCENE_BG,
    fog: false,
    toneMapped: false,
    transparent: opacity < 1,
    opacity,
    depthWrite: opacity > 0.001,
    depthTest: true,
    side: THREE.FrontSide,
})

const syncBackgroundMaskMaterial = (mat) => {
    if (!mat) return
    const solid = mat.opacity >= 0.999
    const visible = mat.opacity > 0.001
    mat.color.set(SCENE_BG)
    mat.transparent = !solid
    mat.depthWrite = visible
    mat.depthTest = true
    mat.side = THREE.FrontSide
    mat.fog = false
    mat.toneMapped = false
}

const contourLine = {
    color: '#4a4844',
    transparent: true,
    opacity: 0.55,
    depthTest: true,
    depthWrite: false,
    blending: THREE.NormalBlending,
}

const MaskMesh = ({ geometry, material }) => (
    <mesh geometry={geometry} material={material} renderOrder={MASK_ORDER} />
)

const ContourLines = ({ geometry, lineRef, opacity = 0.55 }) => (
    <lineSegments ref={lineRef} renderOrder={CONTOUR_ORDER}>
        <edgesGeometry args={[geometry, 4]} />
        <lineBasicMaterial {...contourLine} opacity={opacity} />
    </lineSegments>
)

const Two = () => {
    const tl = useRef()
    const sceneRef = useRef()
    const cameraRef = useRef()
    const cubeRef = useRef()
    const cubeEdgesRef = useRef()
    const cubeEdges2Ref = useRef()
    const boatEdgesRef = useRef()
    const vizor1EdgesRef = useRef()
    const vizor2EdgesRef = useRef()
    const boatRef = useRef()
    const panelRef = useRef()
    const benchRef = useRef()
    const panelEdgesRef = useRef()
    const vizorRef = useRef()

    const scroll = useScroll()
    const { nodes } = useGLTF('/assets/models/yachtTwo.glb')

    const maskMaterials = useMemo(() => ({
        panel: Array.from({ length: 5 }, () => createBackgroundMaskMaterial(1)),
        vizor: [createBackgroundMaskMaterial(1), createBackgroundMaskMaterial(1)],
        bench: [createBackgroundMaskMaterial(1), createBackgroundMaskMaterial(1)],
        boat: Array.from({ length: 4 }, () => createBackgroundMaskMaterial(1)),
        cube: [createBackgroundMaskMaterial(1), createBackgroundMaskMaterial(1)],
    }), [])

    const syncMaskGroup = (group) => {
        group?.children.forEach((mesh) => syncBackgroundMaskMaterial(mesh.material))
    }

    useFrame(() => {
        if (!tl.current || !scroll) return;
        tl.current.seek(scroll.offset * tl.current.duration())

        syncMaskGroup(panelRef.current)
        syncMaskGroup(vizorRef.current)
        syncMaskGroup(benchRef.current)
        syncMaskGroup(boatRef.current)
        syncMaskGroup(cubeRef.current)
    })

    useLayoutEffect(() => {
        if (!sceneRef.current) return

        tl.current = gsap.timeline({ defaults: { duration: 2, ease: "power1.inOut" } });
        tl.current
            .to(sceneRef.current.rotation, { y: -Math.PI / 4 }, 1)
            .to(sceneRef.current.position, { x: 0, y: 0, z: 0 }, 1)
            .to(sceneRef.current.position, { x: -3, y: 4, z: 35 }, 3)

            // .to(panelRef.current.children[0].material, { opacity: 1 }, 3)
            // .to(panelRef.current.children[1].material, { opacity: 1 }, 3)
            // .to(panelRef.current.children[2].material, { opacity: 1 }, 3)
            // .to(panelRef.current.children[3].material, { opacity: 1 }, 3)
            // .to(panelRef.current.children[4].material, { opacity: 1 }, 3)

            // .to(panelRef.current.children[0].material, { opacity: 0 }, 6)
            // .to(panelRef.current.children[1].material, { opacity: 0 }, 6)
            // .to(panelRef.current.children[2].material, { opacity: 0 }, 6)
            // .to(panelRef.current.children[3].material, { opacity: 0 }, 6)
            // .to(panelRef.current.children[4].material, { opacity: 0 }, 6)

            // .to(vizorRef.current.children[0].material, { opacity: 1 }, 8)
            // .to(vizorRef.current.children[1].material, { opacity: 1 }, 8)
            .to(sceneRef.current.position, { x: 0, y: -1, z: 20 }, 8)
            .to(sceneRef.current.rotation, { y: -Math.PI / 2 }, 8)

            // .to(vizorRef.current.children[0].material, { opacity: 0 }, 11)
            // .to(vizorRef.current.children[1].material, { opacity: 0 }, 11)
            // .to(benchRef.current.children[0].material, { opacity: 1 }, 11)
            // .to(benchRef.current.children[1].material, { opacity: 1 }, 11)
            .to(sceneRef.current.position, { x: -3, y: 6, z: 20 }, 11)
            .to(sceneRef.current.rotation, { y: Math.PI / 12 }, 11)

            // .to(benchRef.current.children[0].material, { opacity: 0 }, 13)
            // .to(benchRef.current.children[1].material, { opacity: 0 }, 13)

            // .to(vizorRef.current.children[0].material, { opacity: 1 }, 14)
            // .to(vizorRef.current.children[1].material, { opacity: 1 }, 14)
            // .to(boatRef.current.children[0].material, { opacity: 1 }, 15)
            // .to(boatRef.current.children[1].material, { opacity: 1 }, 15)
            // .to(boatRef.current.children[2].material, { opacity: 1 }, 15)
            // .to(boatRef.current.children[3].material, { opacity: 1 }, 15)
            .to(sceneRef.current.position, { x: -4, y: -2, z: 10 }, 15)
            .to(sceneRef.current.rotation, { y: -Math.PI * 0.7 }, 15)

        if (panelEdgesRef.current?.material) {
            tl.current.to(panelEdgesRef.current.material, { opacity: 0, duration: 1 }, 6)
        }
        if (boatEdgesRef.current?.material) {
            tl.current.to(boatEdgesRef.current.material, { opacity: 0, duration: 1 }, 15)
        }
        if (vizor1EdgesRef.current?.material) {
            tl.current.to(vizor1EdgesRef.current.material, { opacity: 0, duration: 1 }, 15)
        }
        if (vizor2EdgesRef.current?.material) {
            tl.current.to(vizor2EdgesRef.current.material, { opacity: 0, duration: 1 }, 15)
        }

        tl.current.to(sceneRef.current.position, { x: -4, y: 5, z: 10 }, 22)

        return () => {
            tl.current?.kill();
        };
    }, [])

    return (
        <>
            <color attach="background" args={[SCENE_BG]} />
            <PerspectiveCamera
                ref={cameraRef}
                rotation={[0, 0, 0]}
                position={[0, 10, 40]}
                fov={75}
                near={0.1}
                far={1000}
                makeDefault
            />

            <group ref={sceneRef}>
                <lineSegments>
                    <edgesGeometry args={[nodes.boat_2.geometry, 4]} />
                    <lineBasicMaterial {...contourLine} opacity={0.42} />
                </lineSegments>
                <lineSegments>
                    <edgesGeometry args={[nodes.vizor_1.geometry, 4]} />
                    <lineBasicMaterial {...contourLine} opacity={0.38} />
                </lineSegments>
                <lineSegments>
                    <edgesGeometry args={[nodes.vizor_2.geometry, 4]} />
                    <lineBasicMaterial {...contourLine} opacity={0.34} />
                </lineSegments>
                <lineSegments>
                    <edgesGeometry args={[nodes.panel_1.geometry, 4]} />
                    <lineBasicMaterial {...contourLine} opacity={0.3} />
                </lineSegments>
                <lineSegments>
                    <edgesGeometry args={[nodes.bench_1.geometry, 4]} />
                    <lineBasicMaterial {...contourLine} opacity={0.3} />
                </lineSegments>
                <lineSegments>
                    <edgesGeometry args={[nodes.bench_2.geometry, 4]} />
                    <lineBasicMaterial {...contourLine} opacity={0.3} />
                </lineSegments>

                <group ref={panelRef}>
                    <MaskMesh geometry={nodes.panel_1.geometry} material={maskMaterials.panel[0]} />
                    <MaskMesh geometry={nodes.panel_2.geometry} material={maskMaterials.panel[1]} />
                    <MaskMesh geometry={nodes.panel_3.geometry} material={maskMaterials.panel[2]} />
                    <MaskMesh geometry={nodes.panel_4.geometry} material={maskMaterials.panel[3]} />
                    <MaskMesh geometry={nodes.panel_5.geometry} material={maskMaterials.panel[4]} />
                </group>

                <group ref={vizorRef}>
                    <MaskMesh geometry={nodes.vizor_1.geometry} material={maskMaterials.vizor[0]} />
                    <MaskMesh geometry={nodes.vizor_2.geometry} material={maskMaterials.vizor[1]} />
                </group>

                <group ref={benchRef}>
                    <MaskMesh geometry={nodes.bench_1.geometry} material={maskMaterials.bench[0]} />
                    <MaskMesh geometry={nodes.bench_2.geometry} material={maskMaterials.bench[1]} />
                </group>

                <group ref={boatRef}>
                    <MaskMesh geometry={nodes.boat_1.geometry} material={maskMaterials.boat[0]} />
                    <MaskMesh geometry={nodes.boat_2.geometry} material={maskMaterials.boat[1]} />
                    <MaskMesh geometry={nodes.boat_3.geometry} material={maskMaterials.boat[2]} />
                    <MaskMesh geometry={nodes.boat_4.geometry} material={maskMaterials.boat[3]} />
                </group>

                <group ref={cubeRef}>
                    <MaskMesh geometry={nodes.cube_1.geometry} material={maskMaterials.cube[0]} />
                    <MaskMesh geometry={nodes.cube_2.geometry} material={maskMaterials.cube[1]} />
                </group>

                <ContourLines geometry={nodes.panel_1.geometry} lineRef={panelEdgesRef} opacity={0.3} />
                <ContourLines geometry={nodes.vizor_1.geometry} lineRef={vizor1EdgesRef} opacity={0.38} />
                <ContourLines geometry={nodes.vizor_2.geometry} lineRef={vizor2EdgesRef} opacity={0.34} />
                <ContourLines geometry={nodes.boat_2.geometry} lineRef={boatEdgesRef} opacity={0.42} />
                <ContourLines geometry={nodes.cube_1.geometry} lineRef={cubeEdgesRef} />
                <ContourLines geometry={nodes.cube_2.geometry} lineRef={cubeEdges2Ref} />
            </group>
        </>
    );
};

useGLTF.preload('/assets/models/yachtTwo.glb')

export default Two;
