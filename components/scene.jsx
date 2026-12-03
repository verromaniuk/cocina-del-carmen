
'use client';

import { Canvas } from '@react-three/fiber'
import {
  OrbitControls,
  Environment,
  Bounds
} from '@react-three/drei'
import { Suspense } from 'react'

import Model from './model.jsx'

export default function Scene() {
  return (
    <div className="scene-container">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>

        <ambientLight intensity={0.8} />

        <directionalLight
          position={[5, 5, 5]}
          intensity={2}
        />

        <Suspense fallback={null}>
          <Bounds fit clip observe margin={1.2}>
            <Model position={[0, 0, 0]} />
          </Bounds>

          <Environment preset="studio" />
        </Suspense>

        <OrbitControls makeDefault />

      </Canvas>
    </div>
  )
}