import React, { Suspense } from 'react'
import { Environment } from '@react-three/drei'
import Two from './Two.jsx'
import TwoSceneUI from './TwoSceneUI.jsx'

const Bubble = () => {
  return (
    <Suspense fallback={null}>
      <Environment files="/img/HDRI_sea.hdr" />
      <Two />
      <TwoSceneUI />

    </Suspense>
  )
}

export default Bubble
