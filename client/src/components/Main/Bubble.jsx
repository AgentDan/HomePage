import React, { Suspense } from 'react'
import Two from './Two.jsx'
import TwoSceneUI from './TwoSceneUI.jsx'

const Bubble = () => {
  return (
    <>
      <TwoSceneUI />
      <Suspense fallback={null}>
        <Two />
      </Suspense>
    </>
  )
}

export default Bubble
