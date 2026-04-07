import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { ContactShadows, Environment } from '@react-three/drei'
import * as THREE from 'three'

/* ═══════════════════════════════════════════════════════
   DESIGN SYSTEM — Tesla/Apple dark premium palette
   ═══════════════════════════════════════════════════════ */
const PAINT = '#1a2430'
const PAINT_DARK = '#0f161e'
const ACCENT = '#22d3ee'

/* ─── Wheel ─── */
function Wheel({ position, side = 1 }) {
  const spin = useRef()
  useFrame((_, dt) => {
    if (spin.current) spin.current.rotation.y -= dt * 1.4
  })
  return (
    <group position={position} rotation={[0, 0, (Math.PI / 2) * side]}>
      <group ref={spin}>
        {/* tyre */}
        <mesh>
          <torusGeometry args={[0.32, 0.13, 16, 32]} />
          <meshStandardMaterial color="#080808" roughness={0.93} metalness={0} />
        </mesh>
        {/* rim */}
        <mesh>
          <cylinderGeometry args={[0.24, 0.24, 0.16, 24]} />
          <meshPhysicalMaterial color="#18202a" metalness={0.92} roughness={0.1} clearcoat={0.5} clearcoatRoughness={0.1} />
        </mesh>
        {/* hub */}
        <mesh>
          <cylinderGeometry args={[0.06, 0.06, 0.18, 12]} />
          <meshStandardMaterial color="#2a3444" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* spokes */}
        {Array.from({ length: 5 }, (_, i) => {
          const a = (i / 5) * Math.PI * 2
          return (
            <mesh key={i} position={[Math.cos(a) * 0.14, 0.09, Math.sin(a) * 0.14]} rotation={[0, 0, a]}>
              <boxGeometry args={[0.03, 0.015, 0.22]} />
              <meshPhysicalMaterial color="#18202a" metalness={0.92} roughness={0.1} />
            </mesh>
          )
        })}
      </group>
    </group>
  )
}

/* ─── Cab ─── */
function Cab() {
  return (
    <group position={[0, 0, 1]}>
      {/* main body */}
      <mesh position={[0, 0.7, 0]} castShadow>
        <boxGeometry args={[1.7, 1.2, 1.1]} />
        <meshPhysicalMaterial color={PAINT} metalness={0.85} roughness={0.08} clearcoat={1} clearcoatRoughness={0.02} envMapIntensity={2.2} />
      </mesh>

      {/* roof */}
      <mesh position={[0, 1.32, 0]} castShadow>
        <boxGeometry args={[1.72, 0.04, 1.12]} />
        <meshPhysicalMaterial color={PAINT_DARK} metalness={0.75} roughness={0.12} clearcoat={1} clearcoatRoughness={0.04} />
      </mesh>

      {/* roof deflector */}
      <mesh position={[0, 1.38, -0.3]} rotation={[0.2, 0, 0]} castShadow>
        <boxGeometry args={[1.5, 0.03, 0.55]} />
        <meshPhysicalMaterial color={PAINT} metalness={0.82} roughness={0.1} clearcoat={1} clearcoatRoughness={0.04} />
      </mesh>

      {/* windshield */}
      <mesh position={[0, 0.82, 0.57]} rotation={[0.15, 0, 0]}>
        <boxGeometry args={[1.45, 0.85, 0.02]} />
        <meshPhysicalMaterial color="#5588aa" transmission={0.9} thickness={0.3} roughness={0.02} ior={1.52} envMapIntensity={2.5} />
      </mesh>

      {/* side windows */}
      {[-0.87, 0.87].map((x, i) => (
        <mesh key={i} position={[x, 0.8, 0.05]}>
          <boxGeometry args={[0.01, 0.55, 0.65]} />
          <meshPhysicalMaterial color="#5588aa" transmission={0.88} thickness={0.2} roughness={0.02} ior={1.5} />
        </mesh>
      ))}

      {/* front panel (no grille — Tesla style) */}
      <mesh position={[0, 0.32, 0.57]}>
        <boxGeometry args={[1.55, 0.5, 0.02]} />
        <meshPhysicalMaterial color={PAINT_DARK} metalness={0.88} roughness={0.06} clearcoat={1} clearcoatRoughness={0.02} />
      </mesh>

      {/* LED light bar */}
      <mesh position={[0, 0.35, 0.585]}>
        <boxGeometry args={[1.4, 0.025, 0.005]} />
        <meshStandardMaterial color="#e0eaff" emissive="#e0eaff" emissiveIntensity={3} toneMapped={false} />
      </mesh>

      {/* DRL strips */}
      {[-0.55, 0.55].map((x, i) => (
        <group key={i} position={[x, 0.2, 0.585]}>
          <mesh>
            <boxGeometry args={[0.28, 0.015, 0.005]} />
            <meshStandardMaterial color="#e0eaff" emissive="#e0eaff" emissiveIntensity={2.5} toneMapped={false} />
          </mesh>
          <pointLight color="#dde8ff" intensity={3} distance={4} decay={2} position={[0, 0, 0.2]} />
        </group>
      ))}

      {/* bumper */}
      <mesh position={[0, 0.08, 0.56]}>
        <boxGeometry args={[1.75, 0.12, 0.06]} />
        <meshStandardMaterial color="#0a1018" metalness={0.6} roughness={0.25} />
      </mesh>

      {/* side skirts */}
      {[-0.87, 0.87].map((x, i) => (
        <mesh key={i} position={[x, 0.25, 0.1]} castShadow>
          <boxGeometry args={[0.03, 0.28, 0.85]} />
          <meshPhysicalMaterial color={PAINT_DARK} metalness={0.78} roughness={0.12} clearcoat={0.5} clearcoatRoughness={0.1} />
        </mesh>
      ))}

      {/* steps */}
      {[-0.82, 0.82].map((x, i) => (
        <mesh key={i} position={[x, 0.05, 0.15]}>
          <boxGeometry args={[0.08, 0.02, 0.35]} />
          <meshStandardMaterial color="#2a3444" metalness={0.85} roughness={0.1} />
        </mesh>
      ))}
    </group>
  )
}

/* ─── Cargo ─── */
function Cargo() {
  return (
    <group position={[0, 0, -1.2]}>
      {/* main box */}
      <mesh position={[0, 0.75, 0]} castShadow>
        <boxGeometry args={[1.72, 1.4, 3.0]} />
        <meshPhysicalMaterial color={PAINT} metalness={0.72} roughness={0.16} clearcoat={0.8} clearcoatRoughness={0.1} envMapIntensity={1.6} />
      </mesh>

      {/* top cap */}
      <mesh position={[0, 1.47, 0]} castShadow>
        <boxGeometry args={[1.74, 0.03, 3.02]} />
        <meshPhysicalMaterial color={PAINT_DARK} metalness={0.68} roughness={0.18} clearcoat={0.7} clearcoatRoughness={0.1} />
      </mesh>

      {/* accent lines */}
      {[-0.87, 0.87].map((x, i) => (
        <mesh key={i} position={[x, 1.22, 0]}>
          <boxGeometry args={[0.003, 0.015, 2.6]} />
          <meshStandardMaterial color={ACCENT} emissive={ACCENT} emissiveIntensity={0.5} />
        </mesh>
      ))}

      {/* rear */}
      <mesh position={[0, 0.75, -1.52]}>
        <boxGeometry args={[1.72, 1.4, 0.02]} />
        <meshPhysicalMaterial color={PAINT_DARK} metalness={0.72} roughness={0.14} clearcoat={0.8} clearcoatRoughness={0.08} />
      </mesh>

      {/* door seam */}
      <mesh position={[0, 0.75, -1.535]}>
        <boxGeometry args={[0.008, 1.2, 0.003]} />
        <meshStandardMaterial color="#0a0e14" metalness={0.5} roughness={0.4} />
      </mesh>

      {/* handles */}
      {[-0.1, 0.1].map((x, i) => (
        <mesh key={i} position={[x, 0.62, -1.545]}>
          <boxGeometry args={[0.03, 0.1, 0.01]} />
          <meshStandardMaterial color="#c0c8d4" metalness={0.95} roughness={0.05} />
        </mesh>
      ))}

      {/* tail lights */}
      {[-0.75, 0.75].map((x, i) => (
        <group key={i} position={[x, 0.38, -1.545]}>
          <mesh>
            <boxGeometry args={[0.08, 0.2, 0.008]} />
            <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={3} toneMapped={false} />
          </mesh>
          <pointLight color="#dc2626" intensity={1.2} distance={2.5} decay={2} />
        </group>
      ))}

      {/* mud flaps */}
      {[-0.78, 0.78].map((x, i) => (
        <mesh key={i} position={[x, 0.1, -1.4]}>
          <boxGeometry args={[0.25, 0.2, 0.012]} />
          <meshStandardMaterial color="#0a1018" roughness={0.95} />
        </mesh>
      ))}
    </group>
  )
}

/* ─── Chassis ─── */
function Chassis() {
  return (
    <group>
      {[-0.38, 0.38].map((x, i) => (
        <mesh key={i} position={[x, 0.14, -0.2]} castShadow>
          <boxGeometry args={[0.09, 0.06, 4.3]} />
          <meshStandardMaterial color="#141a22" metalness={0.7} roughness={0.3} />
        </mesh>
      ))}
      {[-1.6, -0.5, 0.4, 1.2].map((z, i) => (
        <mesh key={i} position={[0, 0.12, z]}>
          <boxGeometry args={[0.85, 0.035, 0.05]} />
          <meshStandardMaterial color="#141a22" metalness={0.6} roughness={0.4} />
        </mesh>
      ))}
      {/* fuel tank */}
      <mesh position={[0.72, 0.2, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.12, 0.12, 0.4, 14]} />
        <meshStandardMaterial color="#222c38" metalness={0.6} roughness={0.3} />
      </mesh>
    </group>
  )
}

/* ═══ Truck Assembly ═══ */
function Truck() {
  const ref = useRef()

  useFrame((state, dt) => {
    if (!ref.current) return
    ref.current.position.z -= dt * 0.7
    if (ref.current.position.z < -16) ref.current.position.z = 12
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 22) * 0.0008
    ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 17) * 0.0003
  })

  const W = [
    [0.88, 0.32, 0.6],
    [-0.88, 0.32, 0.6],
    [0.88, 0.32, -0.35],
    [-0.88, 0.32, -0.35],
    [0.88, 0.32, -1.85],
    [-0.88, 0.32, -1.85],
    [0.88, 0.32, -2.3],
    [-0.88, 0.32, -2.3],
  ]

  return (
    <group ref={ref} position={[0, 0, 12]}>
      <Cab />
      <Cargo />
      <Chassis />
      {W.map((p, i) => (
        <Wheel key={i} position={p} side={p[0] > 0 ? 1 : -1} />
      ))}
    </group>
  )
}

/* ═══════════════════════════════════════════════════════
   ENVIRONMENT
   ═══════════════════════════════════════════════════════ */

/* Road */
function Road() {
  const ref = useRef()
  useFrame((_, dt) => {
    if (!ref.current) return
    ref.current.position.z += dt * 0.7
    if (ref.current.position.z > 6) ref.current.position.z -= 6
  })
  return (
    <group ref={ref}>
      {Array.from({ length: 14 }, (_, i) => (
        <group key={i} position={[0, 0.002, -i * 6]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <planeGeometry args={[3.4, 6]} />
            <meshPhysicalMaterial color="#0c1018" roughness={0.78} metalness={0.06} clearcoat={0.12} clearcoatRoughness={0.6} />
          </mesh>
          {[0, 1, 2, 3, 4].map(d => (
            <mesh key={d} position={[0, 0.006, -0.4 + d * 1.3]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.05, 0.55]} />
              <meshStandardMaterial color="#333e50" emissive="#333e50" emissiveIntensity={0.12} />
            </mesh>
          ))}
          {[-1.6, 1.6].map((x, j) => (
            <mesh key={j} position={[x, 0.006, 0]} rotation={[-Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.035, 6]} />
              <meshStandardMaterial color="#28323e" emissive="#28323e" emissiveIntensity={0.06} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}

/* Farm grid (abstract left side) */
function FarmLines() {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (!ref.current) return
    const c = ref.current.children
    for (let i = 0; i < c.length; i++) {
      c[i].position.y = 0.004 + Math.sin(clock.elapsedTime * 0.5 + i * 0.35) * 0.002
    }
  })
  return (
    <group ref={ref} position={[-5.5, 0, 0]}>
      {Array.from({ length: 16 }, (_, i) => (
        <mesh key={i} position={[-(i % 4) * 1.0, 0.004, -12 + i * 1.7]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.012, 24]} />
          <meshStandardMaterial color="#1a4a30" emissive="#0f3d22" emissiveIntensity={0.25} transparent opacity={0.45 - i * 0.02} />
        </mesh>
      ))}
    </group>
  )
}

/* City silhouette (abstract right side) */
function CityBlocks() {
  const blocks = useMemo(() => {
    const a = []
    for (let i = 0; i < 14; i++) {
      a.push({
        x: 5 + Math.random() * 8,
        z: -18 + i * 3 + Math.random() * 1.5,
        w: 0.12 + Math.random() * 0.35,
        h: 0.4 + Math.random() * 2.2,
        d: 0.12 + Math.random() * 0.35,
        o: 0.04 + Math.random() * 0.08,
      })
    }
    return a
  }, [])
  return (
    <group>
      {blocks.map((b, i) => (
        <mesh key={i} position={[b.x, b.h / 2, b.z]}>
          <boxGeometry args={[b.w, b.h, b.d]} />
          <meshStandardMaterial color="#182030" emissive="#16243a" emissiveIntensity={0.12} transparent opacity={b.o} />
        </mesh>
      ))}
    </group>
  )
}

/* Dust motes */
function Particles({ count = 25 }) {
  const ref = useRef()
  const data = useMemo(() => {
    const p = new Float32Array(count * 3)
    const s = []
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 22
      p[i * 3 + 1] = Math.random() * 4.5 + 0.4
      p[i * 3 + 2] = (Math.random() - 0.5) * 30
      s.push(0.06 + Math.random() * 0.25)
    }
    return { pos: p, spd: s }
  }, [count])

  useFrame((st, dt) => {
    if (!ref.current) return
    const arr = ref.current.geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      arr[i * 3] += Math.sin(st.clock.elapsedTime * 0.25 + i) * dt * 0.04
      arr[i * 3 + 1] += Math.sin(st.clock.elapsedTime * 0.12 + i * 0.6) * dt * 0.015
      arr[i * 3 + 2] -= dt * data.spd[i]
      if (arr[i * 3 + 2] < -15) arr[i * 3 + 2] = 15
    }
    ref.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={data.pos} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#5888b0" size={0.02} transparent opacity={0.2} sizeAttenuation depthWrite={false} />
    </points>
  )
}

/* Data flow arc */
function DataArc() {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (ref.current) ref.current.material.opacity = 0.06 + Math.sin(clock.elapsedTime * 1.3) * 0.04
  })
  const curve = useMemo(() => new THREE.CatmullRomCurve3([
    new THREE.Vector3(-7, 0.2, 5),
    new THREE.Vector3(-3, 1.6, 2),
    new THREE.Vector3(0, 1.3, -1),
    new THREE.Vector3(4, 1.8, -5),
    new THREE.Vector3(8, 0.6, -9),
  ]), [])
  const geo = useMemo(() => new THREE.TubeGeometry(curve, 80, 0.006, 6, false), [curve])
  return (
    <mesh ref={ref} geometry={geo}>
      <meshStandardMaterial color={ACCENT} emissive={ACCENT} emissiveIntensity={0.5} transparent opacity={0.09} />
    </mesh>
  )
}

/* ═══════════════════════════════════════════════════════
   SCENE EXPORT
   ═══════════════════════════════════════════════════════ */
export default function Hero3DScene() {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.05} color="#c0d0e0" />
      <hemisphereLight args={['#28384a', '#06080c', 0.12]} />

      {/* Key: warm golden hour */}
      <directionalLight
        position={[8, 12, 8]}
        intensity={1.5}
        color="#fde68a"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-far={45}
        shadow-camera-left={-16}
        shadow-camera-right={16}
        shadow-camera-top={16}
        shadow-camera-bottom={-16}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
      />

      {/* Rim: cool blue from behind */}
      <directionalLight position={[-9, 7, -10]} intensity={0.8} color="#38bdf8" />

      {/* Soft fill */}
      <directionalLight position={[5, 2, -3]} intensity={0.12} color="#fbbf24" />

      {/* Top highlight */}
      <pointLight position={[0, 9, 1]} intensity={0.2} color="#dde6f0" distance={22} />

      {/* Environment */}
      <Environment preset="night" environmentIntensity={0.3} />

      {/* Fog */}
      <fog attach="fog" args={['#040810', 12, 42]} />

      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.005, 0]} receiveShadow>
        <planeGeometry args={[90, 90]} />
        <meshPhysicalMaterial color="#050a10" roughness={0.88} metalness={0.04} clearcoat={0.08} clearcoatRoughness={0.85} />
      </mesh>

      <ContactShadows position={[0, 0.001, 0]} opacity={0.75} scale={32} blur={2} far={9} color="#000000" />

      {/* Objects */}
      <Road />
      <Truck />
      <FarmLines />
      <CityBlocks />
      <Particles count={25} />
      <DataArc />
    </>
  )
}
