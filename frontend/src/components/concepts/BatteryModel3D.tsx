import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Shared mutable animation state read inside `useFrame` at 60fps
 * without triggering React re-renders.
 */
export interface BatteryAnimationState {
  assemblyProgress: number; // 0 -> 1 on load
  explodeProgress: number;  // 0 -> 1 on scroll -> 0 at finale
  powerProgress: number;    // 0 -> 1 power-on glow
  sparkIntensity: number;   // 1 -> 0 decaying burst at terminals
  pointerX: number;         // -1..1
  pointerY: number;         // -1..1
  cameraAngle: number;      // radians around Y
  cameraRadius: number;     // distance from target
  cameraHeight: number;     // Y height
  targetOffsetX: number;    // horizontal offset for finale framing
}

interface BatteryModel3DProps {
  stateRef: React.MutableRefObject<BatteryAnimationState>;
  isMobile: boolean;
}

/**
 * Lightweight GPU-friendly terminal spark particle system.
 * Uses pre-allocated Float32Arrays with zero per-frame allocations.
 */
const TerminalSparks: React.FC<{
  stateRef: React.MutableRefObject<BatteryAnimationState>;
  isMobile: boolean;
}> = ({ stateRef, isMobile }) => {
  const count = isMobile ? 22 : 52;
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, velocities, phases } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    const ph = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const isPositive = i % 2 === 0;
      const originX = isPositive ? 0.92 : -0.92;
      pos[i * 3] = originX;
      pos[i * 3 + 1] = 0.95;
      pos[i * 3 + 2] = 0.25;

      // Random outward radial arc velocities
      const angle = (i * 2.39996) % (Math.PI * 2);
      const speed = 0.55 + ((i * 7) % 10) * 0.12;
      vel[i * 3] = Math.cos(angle) * speed * 0.85;
      vel[i * 3 + 1] = 0.65 + ((i * 3) % 7) * 0.22;
      vel[i * 3 + 2] = Math.sin(angle) * speed * 0.85;
      ph[i] = (i / count) * Math.PI * 2;
    }

    return { positions: pos, velocities: vel, phases: ph };
  }, [count]);

  const geometry = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geom;
  }, [positions]);

  useFrame((state) => {
    const pts = pointsRef.current;
    if (!pts) return;

    const sparkLevel = stateRef.current.sparkIntensity;
    const explode = stateRef.current.explodeProgress;
    const mat = pts.material as THREE.PointsMaterial;

    // Sparks appear strongly on load power-on and mildly during high-energy exploded stage
    const activeIntensity = Math.max(sparkLevel, explode > 0.25 && explode < 0.85 ? 0.28 : 0);
    mat.opacity = THREE.MathUtils.clamp(activeIntensity * 0.95, 0, 1);
    pts.visible = mat.opacity > 0.02;
    if (!pts.visible) return;

    const attr = geometry.getAttribute('position') as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    const t = state.clock.elapsedTime;

    for (let i = 0; i < count; i++) {
      const isPositive = i % 2 === 0;
      const originX = isPositive ? 0.92 : -0.92;
      const originY = 0.98 + explode * 1.35;
      const originZ = 0.22;

      const life = ((t * (1.8 + (i % 5) * 0.25) + phases[i]) % 1);
      const gravity = -1.65 * life * life;

      arr[i * 3] = originX + velocities[i * 3] * life;
      arr[i * 3 + 1] = originY + velocities[i * 3 + 1] * life + gravity;
      arr[i * 3 + 2] = originZ + velocities[i * 3 + 2] * life;
    }

    attr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        color="#ff8c42"
        size={isMobile ? 0.09 : 0.075}
        transparent
        opacity={0}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
};

/**
 * Modular 3D Automotive Battery Assembly.
 *
 * REPLACING WITH A .GLB MODEL LATER:
 * 1. Export your battery .glb with named meshes/nodes (`Casing`, `TopLid`, `Plates`, `Terminals`, `Handle`).
 * 2. Call `const { nodes, materials } = useGLTF('/models/battery.glb')` inside this component.
 * 3. Swap the procedural `<RoundedBox>` / `<mesh>` parts below with `<mesh geometry={nodes.Part.geometry} ... />`
 *    while keeping the exact same `useFrame` refs (`casingGroupRef`, `lidGroupRef`, `handleRef`, `plateRefs`)
 *    so GSAP scroll explosions and load assembly work identically.
 */
export const BatteryModel3D: React.FC<BatteryModel3DProps> = ({ stateRef, isMobile }) => {
  const rootGroupRef = useRef<THREE.Group>(null);
  const casingGroupRef = useRef<THREE.Group>(null);
  const frontPlateGroupRef = useRef<THREE.Group>(null);
  const lidGroupRef = useRef<THREE.Group>(null);
  const handleGroupRef = useRef<THREE.Group>(null);
  const busbarGroupRef = useRef<THREE.Group>(null);
  const terminalsGroupRef = useRef<THREE.Group>(null);
  const cellPackRefs = useRef<(THREE.Group | null)[]>([]);
  const powerStripMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const coreGlowMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const posHaloMatRef = useRef<THREE.MeshBasicMaterial>(null);

  const cellIndices = useMemo(() => [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5], []);

  useFrame((state, delta) => {
    const s = stateRef.current;
    const smoothDelta = Math.min(delta, 0.05);

    // Decay load spark intensity naturally after startup
    if (s.sparkIntensity > 0) {
      s.sparkIntensity = Math.max(0, s.sparkIntensity - smoothDelta * 0.38);
    }

    const asm = THREE.MathUtils.clamp(s.assemblyProgress, 0, 1);
    const exp = THREE.MathUtils.clamp(s.explodeProgress, 0, 1);
    const pwr = THREE.MathUtils.clamp(s.powerProgress, 0, 1);

    // 1. Root group pointer tilt + gentle floating idle
    if (rootGroupRef.current) {
      const targetRotX = s.pointerY * (isMobile ? 0.16 : 0.24);
      const targetRotY = s.pointerX * (isMobile ? 0.26 : 0.38);
      rootGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        rootGroupRef.current.rotation.x,
        targetRotX,
        smoothDelta * 6
      );
      rootGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        rootGroupRef.current.rotation.y,
        targetRotY,
        smoothDelta * 6
      );
      rootGroupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.4) * 0.04;
    }

    // 2. Lower Casing Assembly + Explode
    if (casingGroupRef.current) {
      const asmOffset = (1 - asm) * -1.7;
      const expOffset = -exp * 0.45;
      casingGroupRef.current.position.y = asmOffset + expOffset;
      casingGroupRef.current.scale.setScalar(0.85 + asm * 0.15);
    }

    // 3. Front Label / Inspection Panel opens forward during explosion
    if (frontPlateGroupRef.current) {
      frontPlateGroupRef.current.position.z = 0.86 + exp * 1.15 + (1 - asm) * 1.4;
      frontPlateGroupRef.current.position.y = -0.05 - exp * 0.15;
    }

    // 4. 6 Internal Lead-Acid Cell Packs fan out horizontally & vertically
    cellPackRefs.current.forEach((cell, idx) => {
      if (!cell) return;
      const offsetUnit = cellIndices[idx]; // -2.5 .. +2.5
      const asmCellY = (1 - Math.min(1, asm * 1.35)) * (1.8 + idx * 0.22);
      const expCellY = exp * (0.28 + (idx % 2) * 0.22);
      const expCellX = offsetUnit * 0.36 + offsetUnit * exp * 0.28;
      const expCellZ = exp * (idx % 2 === 0 ? 0.28 : -0.22);

      cell.position.set(expCellX, asmCellY + expCellY - 0.06, expCellZ);
    });

    // 5. Copper Busbar Inter-Cell Bridge
    if (busbarGroupRef.current) {
      busbarGroupRef.current.position.y = 0.52 + (1 - asm) * 2.2 + exp * 0.82;
    }

    // 6. Top Manifold Lid lifts cleanly overhead
    if (lidGroupRef.current) {
      const asmLid = (1 - Math.max(0, (asm - 0.25) / 0.75)) * 2.6;
      lidGroupRef.current.position.y = 0.74 + asmLid + exp * 1.35;
    }

    // 7. Carry Handle lifts highest
    if (handleGroupRef.current) {
      const asmHandle = (1 - Math.max(0, (asm - 0.45) / 0.55)) * 3.1;
      handleGroupRef.current.position.y = 0.94 + asmHandle + exp * 2.05;
    }

    // 8. Heavy Terminals ride with the top lid
    if (terminalsGroupRef.current) {
      const asmTerm = (1 - Math.max(0, (asm - 0.35) / 0.65)) * 2.8;
      terminalsGroupRef.current.position.y = 0.92 + asmTerm + exp * 1.35;
    }

    // 9. Power-on glow materials
    const pulse = 0.82 + Math.sin(state.clock.elapsedTime * 3.2) * 0.18;
    if (powerStripMatRef.current) {
      powerStripMatRef.current.emissiveIntensity = pwr * 2.3 * pulse;
    }
    if (coreGlowMatRef.current) {
      coreGlowMatRef.current.emissiveIntensity = pwr * (1.2 + exp * 1.5) * pulse;
    }
    if (posHaloMatRef.current) {
      posHaloMatRef.current.opacity = THREE.MathUtils.clamp(
        pwr * (0.3 + s.sparkIntensity * 0.55),
        0,
        0.85
      );
    }
  });

  return (
    <group ref={rootGroupRef}>
      {/* LOWER POLYPROPYLENE BATTERY CASING */}
      <group ref={casingGroupRef}>
        {/* Main Chassis Block */}
        <RoundedBox args={[2.55, 1.36, 1.58]} radius={0.07} smoothness={isMobile ? 2 : 4} position={[0, -0.04, 0]}>
          <meshStandardMaterial
            color="#1a191b"
            roughness={0.42}
            metalness={0.32}
          />
        </RoundedBox>

        {/* Bottom Mounting Hold-Down Flange */}
        <RoundedBox args={[2.76, 0.14, 1.76]} radius={0.04} smoothness={2} position={[0, -0.68, 0]}>
          <meshStandardMaterial color="#101012" roughness={0.55} metalness={0.4} />
        </RoundedBox>

        {/* Structural Vertical Side Ribs (Left & Right) */}
        {[-1.08, -0.65, 0.65, 1.08].map((x, idx) => (
          <mesh key={idx} position={[x, -0.05, -0.8]}>
            <boxGeometry args={[0.08, 1.15, 0.05]} />
            <meshStandardMaterial color="#272528" roughness={0.5} metalness={0.35} />
          </mesh>
        ))}

        {/* End Wall Grips */}
        {[-1.29, 1.29].map((x, idx) => (
          <mesh key={idx} position={[x, 0.15, 0]}>
            <boxGeometry args={[0.06, 0.72, 1.24]} />
            <meshStandardMaterial color="#242225" roughness={0.48} metalness={0.35} />
          </mesh>
        ))}
      </group>

      {/* FRONT DETACHABLE STUDIO PLATE & CRIMSON ENERGY BAND */}
      <group ref={frontPlateGroupRef} position={[0, -0.05, 0.86]}>
        {/* Brushed Dark Metallic Badge Plate */}
        <RoundedBox args={[2.05, 0.92, 0.08]} radius={0.03} smoothness={2}>
          <meshStandardMaterial color="#222024" roughness={0.28} metalness={0.82} />
        </RoundedBox>

        {/* Glowing Crimson Power Bar */}
        <mesh position={[0, 0.3, 0.045]}>
          <boxGeometry args={[1.82, 0.065, 0.025]} />
          <meshStandardMaterial
            ref={powerStripMatRef}
            color="#E10600"
            emissive="#E10600"
            emissiveIntensity={2}
            roughness={0.2}
          />
        </mesh>

        {/* Precision Engraved Accent Bars */}
        <mesh position={[0, -0.18, 0.045]}>
          <boxGeometry args={[1.3, 0.035, 0.02]} />
          <meshStandardMaterial color="#D0CECE" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.29, 0.045]}>
          <boxGeometry args={[0.75, 0.025, 0.02]} />
          <meshStandardMaterial color="#ff6b63" emissive="#7a0808" emissiveIntensity={0.8} />
        </mesh>
      </group>

      {/* 6 INTERNAL LEAD-ACID CELL PACKS (EXPLODE ON SCROLL) */}
      <group>
        {cellIndices.map((unit, idx) => (
          <group
            key={idx}
            ref={(el) => {
              cellPackRefs.current[idx] = el;
            }}
            position={[unit * 0.36, -0.06, 0]}
          >
            {/* Lead Grid Plate Core */}
            <RoundedBox args={[0.25, 1.02, 1.24]} radius={0.02} smoothness={2}>
              <meshStandardMaterial
                color="#4a4e57"
                metalness={0.78}
                roughness={0.32}
              />
            </RoundedBox>

            {/* Glowing Copper-Red Electrolyte Separator Frame */}
            <mesh position={[0, 0.02, 0]}>
              <boxGeometry args={[0.27, 0.88, 1.27]} />
              <meshStandardMaterial
                ref={idx === 2 ? coreGlowMatRef : undefined}
                color="#8a1812"
                emissive="#E10600"
                emissiveIntensity={1.2}
                transparent
                opacity={0.72}
                roughness={0.25}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* COPPER INTER-CELL BUSBAR BRIDGE */}
      <group ref={busbarGroupRef} position={[0, 0.52, 0]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[2.06, 0.09, 0.14]} />
          <meshStandardMaterial color="#c86428" metalness={0.92} roughness={0.22} />
        </mesh>
        {cellIndices.map((u, i) => (
          <mesh key={i} position={[u * 0.36, -0.06, 0]}>
            <cylinderGeometry args={[0.055, 0.055, 0.14, 12]} />
            <meshStandardMaterial color="#d87b3c" metalness={0.9} roughness={0.25} />
          </mesh>
        ))}
      </group>

      {/* TOP MANIFOLD LID & VENT PLUGS */}
      <group ref={lidGroupRef} position={[0, 0.74, 0]}>
        <RoundedBox args={[2.64, 0.24, 1.66]} radius={0.05} smoothness={isMobile ? 2 : 4}>
          <meshStandardMaterial color="#272529" roughness={0.35} metalness={0.45} />
        </RoundedBox>

        {/* Recessed Vent Manifold Strip */}
        <RoundedBox args={[1.45, 0.07, 0.44]} radius={0.02} smoothness={2} position={[0, 0.12, -0.1]}>
          <meshStandardMaterial color="#151417" roughness={0.4} metalness={0.5} />
        </RoundedBox>

        {/* 6 Flush Vent Caps */}
        {[-0.55, -0.33, -0.11, 0.11, 0.33, 0.55].map((vx, i) => (
          <mesh key={i} position={[vx, 0.16, -0.1]}>
            <cylinderGeometry args={[0.075, 0.075, 0.04, 14]} />
            <meshStandardMaterial color="#58555c" metalness={0.7} roughness={0.3} />
          </mesh>
        ))}

        {/* State-of-Charge Optical Hydrometer Eye */}
        <mesh position={[0.85, 0.13, -0.38]}>
          <cylinderGeometry args={[0.06, 0.06, 0.03, 16]} />
          <meshStandardMaterial
            color="#ff3b30"
            emissive="#E10600"
            emissiveIntensity={2.2}
          />
        </mesh>
      </group>

      {/* HEAVY TERMINAL POSTS (+ POSITIVE RED / - NEGATIVE SILVER) */}
      <group ref={terminalsGroupRef} position={[0, 0.92, 0]}>
        {/* Negative Terminal (-) Left */}
        <group position={[-0.92, 0, 0.26]}>
          <mesh position={[0, -0.04, 0]}>
            <cylinderGeometry args={[0.16, 0.18, 0.08, 20]} />
            <meshStandardMaterial color="#9aa0a8" metalness={0.9} roughness={0.22} />
          </mesh>
          <mesh position={[0, 0.09, 0]}>
            <cylinderGeometry args={[0.095, 0.11, 0.22, 20]} />
            <meshStandardMaterial color="#d0cece" metalness={0.95} roughness={0.16} />
          </mesh>
        </group>

        {/* Positive Terminal (+) Right with Red Collar & Subtle Glow Halo */}
        <group position={[0.92, 0, 0.26]}>
          <mesh position={[0, -0.04, 0]}>
            <cylinderGeometry args={[0.17, 0.19, 0.09, 20]} />
            <meshStandardMaterial
              color="#E10600"
              emissive="#7A0808"
              emissiveIntensity={0.9}
              roughness={0.3}
              metalness={0.35}
            />
          </mesh>
          <mesh position={[0, 0.09, 0]}>
            <cylinderGeometry args={[0.095, 0.11, 0.22, 20]} />
            <meshStandardMaterial color="#e09a6c" metalness={0.95} roughness={0.18} />
          </mesh>
          {/* Soft Additive Glow Sphere around Positive Post */}
          <mesh position={[0, 0.12, 0]}>
            <sphereGeometry args={[0.26, 16, 16]} />
            <meshBasicMaterial
              ref={posHaloMatRef}
              color="#FF6B63"
              transparent
              opacity={0.35}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        </group>
      </group>

      {/* FOLDABLE CARRY HANDLE */}
      <group ref={handleGroupRef} position={[0, 0.94, 0]}>
        <mesh position={[-0.65, 0.12, -0.44]}>
          <boxGeometry args={[0.09, 0.24, 0.09]} />
          <meshStandardMaterial color="#3a383e" roughness={0.45} metalness={0.4} />
        </mesh>
        <mesh position={[0.65, 0.12, -0.44]}>
          <boxGeometry args={[0.09, 0.24, 0.09]} />
          <meshStandardMaterial color="#3a383e" roughness={0.45} metalness={0.4} />
        </mesh>
        <RoundedBox args={[1.42, 0.09, 0.12]} radius={0.03} smoothness={2} position={[0, 0.24, -0.44]}>
          <meshStandardMaterial color="#2b292e" roughness={0.35} metalness={0.5} />
        </RoundedBox>
      </group>

      {/* TERMINAL SPARK PARTICLES */}
      <TerminalSparks stateRef={stateRef} isMobile={isMobile} />
    </group>
  );
};

export default BatteryModel3D;
