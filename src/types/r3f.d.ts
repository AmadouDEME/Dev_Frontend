import type { ThreeElements } from '@react-three/fiber'

declare module 'react' {
  namespace JSX {
    // React + R3F: expose Three.js intrinsic elements
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface IntrinsicElements extends ThreeElements {}
  }
}

export {}
