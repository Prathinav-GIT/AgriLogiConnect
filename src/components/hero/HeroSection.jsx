import { Suspense, useState, useEffect, lazy, useCallback } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { EffectComposer, Bloom, DepthOfField, Vignette, SMAA } from '@react-three/postprocessing'
import { useNavigate } from 'react-router-dom'
import * as THREE from 'three'

const Hero3DScene = lazy(() => import('./Hero3DScene'))

const ROLES = [
  { key: 'farmer', title: 'Farmer', icon: '\u{1F33E}', desc: 'Manage harvests & schedule pickups' },
  { key: 'buyer', title: 'Buyer', icon: '\u{1F3EA}', desc: 'Track orders & verify quality' },
  { key: 'transporter', title: 'Transporter', icon: '\u{1F69B}', desc: 'Optimize routes & deliveries' },
]

export default function HeroSection() {
  const navigate = useNavigate()
  const [canRender3D, setCanRender3D] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(min-width:768px)')
    const check = () => setCanRender3D(mq.matches)
    check()
    mq.addEventListener('change', check)
    return () => mq.removeEventListener('change', check)
  }, [])

  const handleRole = useCallback((key) => navigate(`/role/${key}`), [navigate])

  return (
    <section className="relative w-full min-h-screen overflow-hidden bg-[#050810]">

      {/* 3D Canvas */}
      {canRender3D ? (
        <div className="absolute inset-0 z-0">
          <Suspense fallback={
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-7 h-7 border-2 border-white/10 border-t-white/40 rounded-full animate-spin" />
            </div>
          }>
            <Canvas
              shadows
              dpr={[1, 1.5]}
              camera={{ position: [4, 2.5, 9], fov: 35, near: 0.1, far: 100 }}
              gl={{
                antialias: true,
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 0.85,
                outputColorSpace: THREE.SRGBColorSpace,
              }}
            >
              <OrbitControls
                enableZoom={false}
                enablePan={false}
                autoRotate
                autoRotateSpeed={0.12}
                maxPolarAngle={Math.PI / 2.15}
                minPolarAngle={Math.PI / 4}
                target={[0, 0.6, -1]}
              />
              <Hero3DScene />
              <EffectComposer multisampling={0}>
                <SMAA />
                <Bloom intensity={0.5} luminanceThreshold={0.65} luminanceSmoothing={0.35} mipmapBlur />
                <DepthOfField focusDistance={0.016} focalLength={0.04} bokehScale={3.5} />
                <Vignette eskil={false} offset={0.2} darkness={0.7} />
              </EffectComposer>
            </Canvas>
          </Suspense>
        </div>
      ) : (
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#060c14] via-[#0d1620] to-[#050810]">
          <div className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
              backgroundSize: '42px 42px',
            }}
          />
        </div>
      )}

      {/* Gradient overlays */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#050810]/80 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-white via-white/80 to-transparent" />
      </div>

      {/* Text overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 pointer-events-none">
        <div className="flex-1 min-h-[14vh]" />

        <div className="text-center max-w-3xl pointer-events-auto">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extralight tracking-tight text-white/90 leading-tight mb-4">
            Agri<span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-sky-200 to-cyan-400 font-light">Logi</span>Connect
          </h1>
          <p className="text-sm sm:text-base font-light text-white/45 tracking-wide mb-10">
            Seamless Farm-to-Market Logistics
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            {ROLES.map(({ key, title, icon, desc }) => (
              <button
                key={key}
                onClick={() => handleRole(key)}
                className="group w-full sm:w-44 px-5 py-4 rounded-xl
                           bg-white/[0.04] hover:bg-white/[0.08]
                           border border-white/[0.06] hover:border-cyan-400/20
                           backdrop-blur-md transition-all duration-500 ease-out
                           hover:shadow-[0_0_30px_rgba(34,211,238,0.06)]"
              >
                <span className="text-lg block mb-1">{icon}</span>
                <span className="text-sm font-light text-white/75 group-hover:text-white/90 transition-colors tracking-wide block">
                  {title}
                </span>
                <span className="text-[11px] font-light text-white/30 group-hover:text-white/45 transition-colors block mt-1">
                  {desc}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 min-h-[20vh]" />
      </div>
    </section>
  )
}
