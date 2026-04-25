import React from 'react';
import {Canvas} from "@react-three/fiber";
import {ScrollControls} from "@react-three/drei";
import Overlay from "./Overlay.jsx";
import Bubble from "./Bubble.jsx";

const LayoutMain = () => {
    return (
        <div className="relative w-screen h-screen">
            <Canvas style={{background: '#f1e9db'}} shadows camera={{position: [0, 0, 0], fov: 50, far: 50000}}>
                <ScrollControls pages={10} damping={0.08}>
                    <Overlay/>
                    <Bubble/>
                </ScrollControls>
            </Canvas>
        </div>
    );
};

export default LayoutMain;