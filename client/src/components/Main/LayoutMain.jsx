import React from 'react';
import {Canvas} from "@react-three/fiber";
import {ScrollControls} from "@react-three/drei";
import Bubble from "./Bubble.jsx";
import { SCENE_BG } from "./sceneTheme.js";

const LayoutMain = () => {
    return (
        <div className="relative w-screen h-screen" style={{ background: SCENE_BG }}>
            <Canvas
                gl={{ alpha: false, antialias: true }}
                style={{ background: SCENE_BG }}
                shadows
                camera={{position: [0, 0, 0], fov: 50, far: 50000}}
            >
                <ScrollControls pages={6} damping={0.08}>
                    <Bubble/>
                </ScrollControls>
            </Canvas>
        </div>
    );
};

export default LayoutMain;