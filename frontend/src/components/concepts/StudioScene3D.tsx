import React, { Component, ErrorInfo, ReactNode, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, MeshReflectorMaterial } from '@react-three/drei';
import * as THREE from 'three';
import BatteryModel3D, { BatteryAnimationState } from './BatteryModel3D';

/**
 * Error Boundary ensuring any WebGL/GPU runtime failure falls back cleanly
 * to the static experience instead of crashing the page.
 */
interface CanvasBoundaryProps {
  onFail: () => void;
  children: ReactNode;
}
interface CanvasBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<CanvasBoundaryProps, CanvasBoundaryState> {
  state: CanvasBoundaryState = { hasError: false };

  static getDerivedStateFromError(): CanvasBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn('3D Studio fallback activated:', error.message, info.componentStack);
    this.props.onFail();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

/**
 * Camera flight rig + pointer-following studio key light driven smoothly in useFrame.
 */
const StudioRig: React.FC<{
  stateRef: React.MutableRefObject<BatteryAnimationState>;
  isMobile: boolean;
}> = ({ stateRef, isMobile }) => {
  const followLightRef = useRef<THREE.PointLight>(null);
  const rimLightRef = useRef<THREE.PointLight>(null);
  const lookAtVec = useRef(new THREE.Vector3());

  useFrame(({ camera }, delta) => {
    const s = stateRef.current;
    const dt = Math.min(delta, 0.05);

    // 1. Orbital camera flight around the battery driven by GSAP ScrollTrigger
    const angle = s.cameraAngle;
    const radius = isMobile ? s.cameraRadius + 1.25 : s.cameraRadius;
    const height = s.cameraHeight;

    // Screen-space horizontal pan so the battery always avoids cards regardless of orbit angle
    const pan = isMobile ? 0 : s.targetOffsetX;
    const rightX = Math.cos(angle);
    const rightZ = -Math.sin(angle);

    const targetCamX = Math.sin(angle) * radius + rightX * pan + s.pointerX * 0.42;
    const targetCamZ = Math.cos(angle) * radius + rightZ * pan;
    const targetCamY = height + s.pointerY * -0.25;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, dt * 6);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, dt * 6);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, dt * 6);

    lookAtVec.current.set(
      THREE.MathUtils.lerp(lookAtVec.current.x, rightX * pan, dt * 6),
      0.14,
      THREE.MathUtils.lerp(lookAtVec.current.z, rightZ * pan, dt * 6)
    );
    camera.lookAt(lookAtVec.current);

    // 2. Pointer-following specular studio light
    if (followLightRef.current) {
      followLightRef.current.position.x = THREE.MathUtils.lerp(
        followLightRef.current.position.x,
        s.pointerX * 4.2,
        dt * 7
      );
      followLightRef.current.position.y = THREE.MathUtils.lerp(
        followLightRef.current.position.y,
        1.8 + s.pointerY * -1.6,
        dt * 7
      );
      followLightRef.current.position.z = 3.6;
      followLightRef.current.intensity = 16 + s.powerProgress * 12 + s.sparkIntensity * 14;
    }

    if (rimLightRef.current) {
      rimLightRef.current.intensity = 14 + s.explodeProgress * 12;
    }
  });

  return (
    <>
      <ambientLight intensity={0.42} />

      {/* Overhead Cool Studio Softbox */}
      <directionalLight position={[2.5, 6.5, 3.5]} intensity={1.85} color="#f1f5f9" />

      {/* Pointer-Tracking Warm Red/White Key Light */}
      <pointLight
        ref={followLightRef}
        position={[0, 1.8, 3.6]}
        intensity={24}
        distance={14}
        decay={2}
        color="#ff857d"
      />

      {/* Deep Crimson Back Rim Light */}
      <pointLight
        ref={rimLightRef}
        position={[-3.4, 2.2, -3.6]}
        intensity={16}
        distance={15}
        decay={2}
        color="#E10600"
      />
    </>
  );
};

interface StudioScene3DProps {
  stateRef: React.MutableRefObject<BatteryAnimationState>;
  isMobile: boolean;
  onWebGLFail: () => void;
}

export const StudioScene3D: React.FC<StudioScene3DProps> = ({
  stateRef,
  isMobile,
  onWebGLFail,
}) => {
  return (
    <WebGLErrorBoundary onFail={onWebGLFail}>
      <Canvas
        dpr={isMobile ? [1, 1.35] : [1, 2]}
        camera={{ position: [1.8, 1.4, 5.2], fov: isMobile ? 48 : 40 }}
        gl={{
          antialias: !isMobile,
          powerPreference: 'high-performance',
          alpha: false,
        }}
        onCreated={({ gl }) => {
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.1;
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            onWebGLFail();
          });
        }}
        className="w-full h-full"
      >
        <color attach="background" args={['#08080a']} />
        <fog attach="fog" args={['#08080a', 7.5, 19]} />

        {/* Local procedural studio reflections (zero external network fetches) */}
        <Environment resolution={isMobile ? 64 : 256}>
          <group rotation={[-Math.PI / 3, 0, 0]}>
            <Lightformer
              form="rect"
              intensity={2.4}
              color="#ffffff"
              scale={[8, 3, 1]}
              position={[0, 4, 2]}
            />
            <Lightformer
              form="rect"
              intensity={1.8}
              color="#ff6b63"
              scale={[6, 2, 1]}
              position={[-4, 1.5, -2]}
              rotation={[0, Math.PI / 2, 0]}
            />
            <Lightformer
              form="ring"
              intensity={1.5}
              color="#d0cece"
              scale={4}
              position={[4, 2, 2]}
            />
          </group>
        </Environment>

        <StudioRig stateRef={stateRef} isMobile={isMobile} />

        <BatteryModel3D stateRef={stateRef} isMobile={isMobile} />

        {/* Dark Studio Floor: Real planar reflector on desktop, lighter metallic surface on mobile */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.92, 0]}>
          <circleGeometry args={[14, 48]} />
          {isMobile ? (
            <meshStandardMaterial
              color="#111115"
              roughness={0.32}
              metalness={0.78}
            />
          ) : (
            <MeshReflectorMaterial
              blur={[260, 60]}
              resolution={512}
              mixBlur={1}
              mixStrength={32}
              roughness={0.38}
              depthScale={1}
              minDepthThreshold={0.4}
              maxDepthThreshold={1.4}
              color="#101014"
              metalness={0.72}
              mirror={0.45}
            />
          )}
        </mesh>

        {/* Subtle red studio floor ring beneath the battery */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.91, 0]}>
          <ringGeometry args={[1.65, 1.72, 64]} />
          <meshBasicMaterial color="#E10600" transparent opacity={0.42} />
        </mesh>
      </Canvas>
    </WebGLErrorBoundary>
  );
};

export default StudioScene3D;
