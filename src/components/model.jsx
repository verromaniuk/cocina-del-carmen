import { useGLTF } from '@react-three/drei'

export default function Model(props) {
  const { scene } = useGLTF('/bread.glb')

  return (
    <primitive
      object={scene}
      {...props}
    />
  )
}

useGLTF.preload('/bread.glb')