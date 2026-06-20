import React, { useLayoutEffect, useRef } from 'react';
import { useFrame } from "@react-three/fiber";
import gsap from "gsap";
import * as THREE from "three";
import { useGLTF, useScroll, PerspectiveCamera } from '@react-three/drei'

const Two = () => {
    const tl = useRef()
    const sceneRef = useRef()
    const cameraRef = useRef()
    const vizorRef = useRef()
    const boatEdgesRef = useRef()
    const vizor1EdgesRef = useRef()
    const vizor2EdgesRef = useRef()
    const boatRef = useRef()
    const panelRef = useRef()
    const benchRef = useRef()
    const panelEdgesRef = useRef()
    const cubeRef = useRef()

    const scroll = useScroll()
    const { nodes, materials } = useGLTF('/assets/models/yachtTwo.glb')

    useFrame(() => {
        if (!tl.current) return;
        tl.current.seek(scroll.offset * tl.current.duration())
    })

    useLayoutEffect(() => {
        tl.current = gsap.timeline({ defaults: { duration: 2, ease: "power1.inOut" } });
        tl.current
            .to(sceneRef.current.rotation, { y: -Math.PI / 4 }, 1)
            .to(sceneRef.current.position, { x: 0, y: 0, z: 0 }, 1)
            .to(sceneRef.current.position, { x: -3, y: 4, z: 35 }, 3)

            // .to(cubeRef.current.children[0].material, { opacity: 1 }, 2)
            // .to(cubeRef.current.children[1].material, { opacity: 1 }, 2)

            .to(panelRef.current.children[0].material, { opacity: 1 }, 3)
            .to(panelRef.current.children[1].material, { opacity: 1 }, 3)
            .to(panelRef.current.children[2].material, { opacity: 1 }, 3)
            .to(panelRef.current.children[3].material, { opacity: 1 }, 3)
            .to(panelRef.current.children[4].material, { opacity: 1 }, 3)

            .to(panelRef.current.children[0].material, { opacity: 0 }, 6)
            .to(panelRef.current.children[1].material, { opacity: 0 }, 6)
            .to(panelRef.current.children[2].material, { opacity: 0 }, 6)
            .to(panelRef.current.children[3].material, { opacity: 0 }, 6)
            .to(panelRef.current.children[4].material, { opacity: 0 }, 6)

            .to(vizorRef.current.children[0].material, { opacity: 1 }, 8)
            .to(vizorRef.current.children[1].material, { opacity: 1 }, 8)
            .to(sceneRef.current.position, { x: 0, y: -1, z: 20 }, 8)
            .to(sceneRef.current.rotation, { y: -Math.PI / 2 }, 8)

            .to(vizorRef.current.children[0].material, { opacity: 0 }, 11)
            .to(vizorRef.current.children[1].material, { opacity: 0 }, 11)
            .to(benchRef.current.children[0].material, { opacity: 1 }, 11)
            .to(benchRef.current.children[1].material, { opacity: 1 }, 11)
            .to(sceneRef.current.position, { x: -3, y: 6, z: 20 }, 11)
            .to(sceneRef.current.rotation, { y: Math.PI / 12 }, 11)

            .to(benchRef.current.children[0].material, { opacity: 0 }, 13)
            .to(benchRef.current.children[1].material, { opacity: 0 }, 13)

            .to(vizorRef.current.children[0].material, { opacity: 1 }, 14)
            .to(vizorRef.current.children[1].material, { opacity: 1 }, 14)
            .to(boatRef.current.children[0].material, { opacity: 1 }, 15)
            .to(boatRef.current.children[1].material, { opacity: 1 }, 15)
            .to(boatRef.current.children[2].material, { opacity: 1 }, 15)
            .to(boatRef.current.children[3].material, { opacity: 1 }, 15)
            .to(sceneRef.current.position, { x: -4, y: -2, z: 10 }, 15)
            .to(sceneRef.current.rotation, { y: -Math.PI * 0.7 }, 15)

            .to(boatEdgesRef.current.material, {opacity: 0,duration: 1}, 15)
            .to(vizor1EdgesRef.current.material, {opacity: 0,duration: 1}, 15)
            .to(vizor2EdgesRef.current.material, {opacity: 0,duration: 1}, 15)
            .to(panelEdgesRef.current.material, {opacity: 0,duration: 1}, 15)

            .to(sceneRef.current.position, { x: -4, y: 5, z: 10 }, 22)

        return () => {
            tl.current?.kill();
        };
    }, [])

    return (
        <>
            <color attach="background" args={["#f1e9db"]} />
            <fog attach="fog" args={["#e7dece", 20, 100]} />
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

                <group ref={cubeRef}>
                    <mesh
                        geometry={nodes.cube_1.geometry}
                        material={materials.cubewhite}
                        material-opacity={0}
                        material-transparent={true}
                    />
                    <mesh
                        geometry={nodes.cube_2.geometry}
                        material={materials.cubeBlack}
                        material-opacity={0}
                        material-transparent={true}
                    />
                </group>
                
                <group ref={panelRef}>
                    <mesh
                        geometry={nodes.panel_1.geometry}
                        material={materials.panelWhite}
                        material-opacity={0}
                        material-transparent={true}
                    />
                    <mesh
                        geometry={nodes.panel_2.geometry}
                        material={materials.BlackOne}
                        material-opacity={0}
                        material-transparent={true}
                    />
                    <mesh
                        geometry={nodes.panel_3.geometry}
                        material={materials.BlackMat}
                        material-opacity={0}
                        material-transparent={true}
                    />
                    <mesh
                        geometry={nodes.panel_4.geometry}
                        material={materials.lampGreen}
                        material-opacity={0}
                        material-transparent={true}
                    />
                    <mesh
                        geometry={nodes.panel_5.geometry}
                        material={materials.lampRed}
                        material-opacity={0}
                        material-transparent={true}
                    />
                </group>

                <group ref={vizorRef}>
                    <mesh
                        geometry={nodes.vizor_1.geometry}
                        material={materials.vizorWhite}
                        material-opacity={0}
                        material-transparent={true}
                    />
                    <mesh
                        geometry={nodes.vizor_2.geometry}
                        material={materials.vizorChrome}
                        material-opacity={0}
                        material-transparent={true}
                    />
                </group>

                <group ref={benchRef}>
                    <mesh
                        geometry={nodes.bench_1.geometry}
                        material={materials.benchWhite}
                        material-opacity={0}
                        material-transparent={true}
                    />
                    <mesh
                        geometry={nodes.bench_2.geometry}
                        material={materials.benchChrome}
                        material-opacity={0}
                        material-transparent={true}
                    />
                </group>

                <group ref={boatRef}>
                    <mesh
                        geometry={nodes.boat_1.geometry}
                        material={materials.boatChrome}
                        material-opacity={0}
                        material-transparent={true}
                    />
                    <mesh
                        geometry={nodes.boat_2.geometry}
                        material={materials.boatWhite}
                        material-opacity={0}
                        material-transparent={true}
                    />
                    <mesh
                        geometry={nodes.boat_3.geometry}
                        material={materials.tik}
                        material-opacity={0}
                        material-transparent={true}
                    />
                    <mesh
                        geometry={nodes.boat_4.geometry}
                        material={materials.podushka}
                        material-opacity={0}
                        material-transparent={true}
                    />
                </group>


                {/* <group >
                    <mesh ref={edgesRef} opacity={0} transparent geometry={nodes.vizorSketch.geometry}>
                        <meshBasicMaterial transparent opacity={1} />
                        <Edges transparent color="black" threshold={73} />
                    </mesh>
                </group> */}

                <lineSegments ref={boatEdgesRef}>
                    <edgesGeometry args={[nodes.boat_2.geometry, 4]} />
                    <lineBasicMaterial
                        color="#4d4a45"
                        transparent
                        opacity={0.42}
                        depthWrite={true}
                        blending={THREE.NormalBlending}
                    />
                </lineSegments>

                <lineSegments ref={vizor1EdgesRef}>
                    <edgesGeometry args={[nodes.vizor_1.geometry, 4]} />
                    <lineBasicMaterial
                        color="#55514c"
                        transparent
                        opacity={0.38}
                        depthWrite={true}
                        blending={THREE.NormalBlending}
                    />
                </lineSegments>

                <lineSegments ref={vizor2EdgesRef}>
                    <edgesGeometry args={[nodes.vizor_2.geometry, 4]} />
                    <lineBasicMaterial
                        color="#5b5752"
                        transparent
                        opacity={0.34}
                        depthWrite={true}
                        blending={THREE.NormalBlending}
                    />
                </lineSegments>
                
                <lineSegments ref={panelEdgesRef}>
                    <edgesGeometry args={[nodes.panel_1.geometry, 4]} />
                    <lineBasicMaterial
                        color="#4a4844"
                        transparent
                        opacity={0.3}
                        depthWrite={true}
                        blending={THREE.NormalBlending}
                    />
                </lineSegments>

                <lineSegments ref={cubeRef}>
                    <edgesGeometry args={[nodes.cube_1.geometry, 4]} />
                    <lineBasicMaterial
                        color="#4a4844"
                        transparent
                        opacity={0.3}
                        depthWrite={true}
                        blending={THREE.NormalBlending}
                    />
                </lineSegments>


            </group>
        </>
    );
};

export default Two;