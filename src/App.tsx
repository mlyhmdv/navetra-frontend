import { motion, useReducedMotion } from 'framer-motion'
import {
  Activity,
  ArrowRight,
  Brain,
  Cloud,
  Cpu,
  GitCompare,
  GitFork,
  Gauge,
  Globe,
  Moon,
  Network,
  Radio,
  Route,
  Sparkles,
  Sun,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'

type Mode = 'chaos' | 'optimized'

function usePointerGlow() {
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      const mx = ((e.clientX - r.left) / r.width) * 100
      const my = ((e.clientY - r.top) / r.height) * 100
      el.style.setProperty('--mx', `${mx}%`)
      el.style.setProperty('--my', `${my}%`)
    }

    el.addEventListener('pointermove', onMove)
    return () => el.removeEventListener('pointermove', onMove)
  }, [])

  return ref
}

function Pill({
  children,
  tone = 'violet',
}: {
  children: React.ReactNode
  tone?: 'violet' | 'cyan' | 'emerald' | 'slate'
}) {
  const cls =
    tone === 'violet'
      ? 'border-violet-400/25 bg-violet-500/10 text-violet-200'
      : tone === 'cyan'
        ? 'border-cyan-300/25 bg-cyan-400/10 text-cyan-100'
        : tone === 'emerald'
          ? 'border-emerald-300/25 bg-emerald-400/10 text-emerald-100'
          : 'border-white/10 bg-white/5 text-white/80'
  return (
    <span
      className={[
        'inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[12px] tracking-wide',
        cls,
      ].join(' ')}
    >
      {children}
    </span>
  )
}

function GlassCard({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={[
        'relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] shadow-[0_1px_0_0_rgba(255,255,255,0.06)_inset,0_0_0_1px_rgba(255,255,255,0.08)_inset,0_18px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl',
        className,
      ].join(' ')}
    >
      <div className="noise absolute inset-0 opacity-50" />
      <div className="relative">{children}</div>
    </div>
  )
}

function BrainViz() {
  const nodes = useMemo(
    () => [
      { id: 'i1', x: 12, y: 22 },
      { id: 'i2', x: 20, y: 58 },
      { id: 'i3', x: 18, y: 82 },
      { id: 'h1', x: 42, y: 18 },
      { id: 'h2', x: 46, y: 44 },
      { id: 'h3', x: 44, y: 70 },
      { id: 'h4', x: 40, y: 88 },
      { id: 'o1', x: 74, y: 26 },
      { id: 'o2', x: 78, y: 52 },
      { id: 'o3', x: 72, y: 78 },
      { id: 'o4', x: 86, y: 66 },
    ],
    [],
  )

  const edges = useMemo(() => {
    const from = (a: string) => nodes.find((n) => n.id === a)!
    const pairs: Array<[string, string]> = [
      ['i1', 'h1'],
      ['i1', 'h2'],
      ['i2', 'h2'],
      ['i2', 'h3'],
      ['i3', 'h3'],
      ['i3', 'h4'],
      ['h1', 'o1'],
      ['h2', 'o1'],
      ['h2', 'o2'],
      ['h3', 'o2'],
      ['h3', 'o3'],
      ['h4', 'o3'],
      ['h3', 'o4'],
    ]
    return pairs.map(([a, b]) => ({ a: from(a), b: from(b), key: `${a}-${b}` }))
  }, [nodes])

  return (
    <div className="relative mx-auto aspect-[16/9] w-full max-w-3xl">
      <div className="absolute inset-0 rounded-2xl bg-[radial-gradient(600px_circle_at_20%_10%,rgba(139,92,246,0.22),transparent_50%),radial-gradient(560px_circle_at_90%_40%,rgba(34,211,238,0.16),transparent_45%),radial-gradient(420px_circle_at_40%_100%,rgba(16,185,129,0.12),transparent_45%)]" />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        role="img"
        aria-label="Navetra AI architecture nodes and connections"
      >
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="rgba(139,92,246,0.9)" />
            <stop offset="0.55" stopColor="rgba(34,211,238,0.8)" />
            <stop offset="1" stopColor="rgba(16,185,129,0.75)" />
          </linearGradient>
          <filter id="softGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="0.8" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {edges.map((e, idx) => (
          <motion.line
            key={e.key}
            x1={e.a.x}
            y1={e.a.y}
            x2={e.b.x}
            y2={e.b.y}
            stroke="url(#g)"
            strokeWidth="0.6"
            strokeOpacity="0.65"
            filter="url(#softGlow)"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.8 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, delay: 0.06 * idx }}
          />
        ))}

        {nodes.map((n, idx) => (
          <motion.g
            key={n.id}
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.04 * idx }}
          >
            <circle cx={n.x} cy={n.y} r="2.4" fill="rgba(255,255,255,0.12)" />
            <circle cx={n.x} cy={n.y} r="1.4" fill="url(#g)" />
          </motion.g>
        ))}
      </svg>

      <div className="absolute inset-0 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm" />
    </div>
  )
}

function BeforeAfter({
  mode,
  slider,
}: {
  mode: Mode
  slider: number
}) {
  const clip = `${100 - slider}%`
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:44px_44px] opacity-[0.08]" />
      <div className="absolute inset-0 opacity-90 bg-[radial-gradient(600px_circle_at_var(--mx,50%)_var(--my,30%),rgba(139,92,246,0.22),transparent_45%),radial-gradient(500px_circle_at_80%_10%,rgba(34,211,238,0.16),transparent_40%),radial-gradient(450px_circle_at_20%_80%,rgba(16,185,129,0.12),transparent_45%)]" />

      <div className="relative grid gap-0">
        <div className="relative h-[320px] sm:h-[380px]">
          <div className="absolute inset-0">
            <FlowMap kind="optimized" />
          </div>

          <div
            className="absolute inset-0"
            style={{ clipPath: `inset(0 ${clip} 0 0)` }}
            aria-hidden={mode === 'optimized'}
          >
            <FlowMap kind="chaos" />
          </div>

          <div className="absolute left-4 top-4 flex items-center gap-2">
            <Pill tone="slate">
              <GitCompare className="h-3.5 w-3.5" />
              Comparison
            </Pill>
          </div>

          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 text-xs">
            <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-white/80 backdrop-blur">
              Current Traffic Chaos
            </span>
            <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-white/80 backdrop-blur">
              Navetra Optimized Flow
            </span>
          </div>

          <div
            className="absolute inset-y-0"
            style={{ left: `${slider}%`, transform: 'translateX(-1px)' }}
            aria-hidden
          >
            <div className="h-full w-[2px] bg-gradient-to-b from-transparent via-white/70 to-transparent" />
          </div>
        </div>
      </div>
    </div>
  )
}

function FlowMap({ kind }: { kind: 'chaos' | 'optimized' }) {
  const isChaos = kind === 'chaos'
  const a = isChaos ? 'rgba(239,68,68,0.9)' : 'rgba(34,211,238,0.9)'
  const b = isChaos ? 'rgba(245,158,11,0.85)' : 'rgba(16,185,129,0.85)'
  const glow = isChaos ? 'rgba(239,68,68,0.22)' : 'rgba(34,211,238,0.18)'

  return (
    <svg
      className="h-full w-full"
      viewBox="0 0 1200 520"
      preserveAspectRatio="none"
      role="img"
      aria-label={isChaos ? 'Congestion heat' : 'Balanced traffic flow'}
    >
      <defs>
        <filter id={`m-${kind}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="7" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id={`g-${kind}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>

      <rect width="1200" height="520" fill={glow} opacity="0.35" />

      <g filter={`url(#m-${kind})`} opacity="0.95">
        <path
          d="M-40 110 C 160 60, 340 60, 560 130 S 980 240, 1260 120"
          stroke={`url(#g-${kind})`}
          strokeWidth={isChaos ? 10 : 7}
          fill="none"
        />
        <path
          d="M-40 300 C 210 200, 420 210, 640 320 S 1000 520, 1260 330"
          stroke={`url(#g-${kind})`}
          strokeWidth={isChaos ? 14 : 7}
          fill="none"
          opacity={isChaos ? 0.95 : 0.9}
        />
        <path
          d="M80 540 C 220 430, 330 400, 520 380 S 840 300, 980 80"
          stroke={`url(#g-${kind})`}
          strokeWidth={isChaos ? 9 : 6}
          fill="none"
          opacity={0.9}
        />
        <path
          d="M380 -30 C 520 80, 610 120, 760 180 S 1030 330, 1200 250"
          stroke={`url(#g-${kind})`}
          strokeWidth={isChaos ? 8 : 6}
          fill="none"
          opacity={0.85}
        />
        <path
          d="M160 210 C 250 180, 350 170, 430 200 S 560 280, 680 250 S 900 120, 1080 170"
          stroke={`url(#g-${kind})`}
          strokeWidth={isChaos ? 7 : 5}
          fill="none"
          opacity={0.9}
        />
      </g>

      <g opacity="0.9">
        {Array.from({ length: 22 }).map((_, i) => {
          const x = 80 + i * 50
          const y = (i % 2 === 0 ? 130 : 310) + (isChaos ? (i % 3) * 18 : (i % 3) * 8)
          const r = isChaos ? 7 + (i % 4) * 2 : 5 + (i % 3)
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={r}
              fill={isChaos ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.08)'}
              stroke={`url(#g-${kind})`}
              strokeWidth={1.5}
              opacity={isChaos ? 0.9 : 0.85}
            />
          )
        })}
      </g>
    </svg>
  )
}

function App() {
  const reduceMotion = useReducedMotion()
  const glowRef = usePointerGlow()
  const [dark, setDark] = useState(true)
  const [mode, setMode] = useState<Mode>('chaos')
  const [slider, setSlider] = useState(54)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', dark)
  }, [dark])

  const ease = [0.2, 0.8, 0.2, 1] as const
  const reveal = (d = 0) => ({
    initial: reduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 },
    whileInView: reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-120px' },
    transition: { duration: 0.7, ease, delay: d },
  })

  return (
    <div
      className={[
        'min-h-svh bg-[#05060a] text-white antialiased transition-[filter] duration-300',
        dark ? '' : '[filter:invert(1)]',
      ].join(' ')}
    >
      <div
        ref={glowRef}
        className="relative isolate overflow-hidden bg-[radial-gradient(600px_circle_at_var(--mx,50%)_var(--my,30%),rgba(139,92,246,0.22),transparent_45%),radial-gradient(500px_circle_at_80%_10%,rgba(34,211,238,0.16),transparent_40%),radial-gradient(450px_circle_at_20%_80%,rgba(16,185,129,0.12),transparent_45%)]"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:52px_52px] opacity-[0.07]" />
        <div className="noise absolute inset-0 opacity-40" />

        <header className="relative mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] shadow-[0_1px_0_0_rgba(255,255,255,0.06)_inset,0_0_0_1px_rgba(255,255,255,0.08)_inset,0_18px_60px_rgba(0,0,0,0.45)] backdrop-blur">
              <Brain className="h-5 w-5 text-violet-200" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-wide">Navetra</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#comparison"
              className="hidden rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/80 backdrop-blur hover:bg-white/[0.06] sm:inline-flex"
            >
              See the difference
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => setDark((v) => !v)}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white/80 backdrop-blur hover:bg-white/[0.06]"
              aria-label="Toggle dark mode"
            >
              {dark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
              <span className="hidden sm:inline">{dark ? 'Dark' : 'Light'}</span>
            </button>
          </div>
        </header>

        <main className="relative mx-auto w-full max-w-6xl px-5 pb-20 pt-10 sm:px-6 sm:pb-28 sm:pt-16">
          <motion.div {...reveal(0)} className="mx-auto max-w-3xl text-center">
            <div className="mb-6 flex flex-wrap items-center justify-center gap-2">
              <Pill tone="violet">
                <Sparkles className="h-3.5 w-3.5" />
                Proactive traffic balancing
              </Pill>
              <Pill tone="cyan">
                <Network className="h-3.5 w-3.5" />
                Graph Neural Networks
              </Pill>
              <Pill tone="emerald">
                <Activity className="h-3.5 w-3.5" />
                Temporal Fusion Transformers
              </Pill>
            </div>

            <h1 className="text-balance bg-gradient-to-b from-white to-white/70 bg-clip-text text-4xl font-semibold tracking-[-0.04em] text-transparent sm:text-6xl">
              Don&apos;t Just React to Traffic. Predict and Prevent It.
            </h1>
            <p className="mt-5 text-pretty text-base text-white/70 sm:text-lg">
              The first AI-integrated system using GNN and TFT to balance urban
              mobility before congestion happens.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#brain"
                className="inline-flex w-full items-center justify-center rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-black shadow-[0_1px_0_0_rgba(255,255,255,0.06)_inset,0_0_0_1px_rgba(255,255,255,0.08)_inset,0_18px_60px_rgba(0,0,0,0.45)] hover:opacity-95 sm:w-auto"
              >
                Explore the AI Brain
                <Brain className="ml-2 h-4 w-4" />
              </a>
              <a
                href="#workflow"
                className="inline-flex w-full items-center justify-center rounded-2xl border border-white/12 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white/80 backdrop-blur hover:bg-white/[0.06] sm:w-auto"
              >
                Technical workflow
                <Cpu className="ml-2 h-4 w-4" />
              </a>
            </div>
          </motion.div>

          <motion.div {...reveal(0.1)} className="mt-12 sm:mt-16">
            <BeforeAfter mode={mode} slider={slider} />
            <div
              id="comparison"
              className="mt-4 flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4 backdrop-blur sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-center gap-2 text-sm text-white/70">
                <Route className="h-4 w-4 text-white/70" />
                Toggle or drag to reveal the city-wide load balancing effect.
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="inline-flex overflow-hidden rounded-full border border-white/10 bg-black/20">
                  <button
                    type="button"
                    onClick={() => setMode('chaos')}
                    className={[
                      'px-4 py-2 text-xs font-semibold tracking-wide',
                      mode === 'chaos'
                        ? 'bg-white/10 text-white'
                        : 'text-white/60 hover:bg-white/5',
                    ].join(' ')}
                    aria-pressed={mode === 'chaos'}
                  >
                    Chaos
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('optimized')}
                    className={[
                      'px-4 py-2 text-xs font-semibold tracking-wide',
                      mode === 'optimized'
                        ? 'bg-white/10 text-white'
                        : 'text-white/60 hover:bg-white/5',
                    ].join(' ')}
                    aria-pressed={mode === 'optimized'}
                  >
                    Optimized
                  </button>
                </div>

                <label className="flex items-center gap-3 text-xs text-white/60">
                  Reveal
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={mode === 'optimized' ? 0 : slider}
                    onChange={(e) => {
                      const v = Number(e.target.value)
                      setSlider(v)
                      setMode(v === 0 ? 'optimized' : 'chaos')
                    }}
                    className="w-44 accent-violet-300"
                    aria-label="Comparison reveal slider"
                  />
                </label>
              </div>
            </div>
          </motion.div>

          <section id="brain" className="mt-16 sm:mt-24">
            <motion.div {...reveal(0)} className="mx-auto max-w-4xl text-center">
              <div className="mb-3 inline-flex items-center gap-2 text-sm text-white/60">
                <Brain className="h-4 w-4 text-violet-200" />
                Visual AI Architecture
              </div>
              <h2 className="text-balance text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                The Brain that sees space and time.
              </h2>
              <p className="mt-4 text-pretty text-white/70">
                Navetra fuses a city-scale road graph with future-aware
                forecasting to shift demand before bottlenecks emerge.
              </p>
            </motion.div>

            <motion.div {...reveal(0.1)} className="mt-10">
              <BrainViz />
            </motion.div>

            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <motion.div {...reveal(0)} className="h-full">
                <GlassCard className="h-full p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-sm font-semibold">
                        <GitFork className="h-4 w-4 text-cyan-200" />
                        GNN
                      </div>
                      <div className="mt-2 text-lg font-semibold">
                        Spatial Awareness
                      </div>
                    </div>
                    <Pill tone="cyan">
                      <Network className="h-3.5 w-3.5" />
                      Road graph intelligence
                    </Pill>
                  </div>
                  <p className="mt-4 text-sm text-white/70">
                    Understanding how traffic flows through connected road
                    graphs to anticipate ripple effects across intersections.
                  </p>
                </GlassCard>
              </motion.div>

              <motion.div {...reveal(0.05)} className="h-full">
                <GlassCard className="h-full p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-sm font-semibold">
                        <Activity className="h-4 w-4 text-emerald-200" />
                        TFT
                      </div>
                      <div className="mt-2 text-lg font-semibold">
                        Temporal Precision
                      </div>
                    </div>
                    <Pill tone="emerald">
                      <Gauge className="h-3.5 w-3.5" />
                      87% prediction accuracy
                    </Pill>
                  </div>
                  <p className="mt-4 text-sm text-white/70">
                    Processing historical patterns and future time-series for
                    87% prediction accuracy to act ahead of congestion.
                  </p>
                </GlassCard>
              </motion.div>
            </div>
          </section>

          <section id="impact" className="mt-16 sm:mt-24">
            <motion.div {...reveal(0)} className="mx-auto max-w-4xl">
              <div className="mb-3 flex items-center gap-2 text-sm text-white/60">
                <Gauge className="h-4 w-4 text-violet-200" />
                Results & Impact
              </div>
              <h2 className="text-balance text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                Efficiency you can feel in the city.
              </h2>
            </motion.div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <motion.div {...reveal(0)} className="h-full">
                <GlassCard className="h-full p-6">
                  <div className="text-4xl font-semibold tracking-[-0.04em]">
                    87%
                  </div>
                  <div className="mt-2 text-sm font-semibold text-white/80">
                    Prediction Hit Rate
                  </div>
                  <div className="mt-3 text-sm text-white/60">
                    Precision in forecasting congestion before it forms.
                  </div>
                </GlassCard>
              </motion.div>
              <motion.div {...reveal(0.05)} className="h-full">
                <GlassCard className="h-full p-6">
                  <div className="text-4xl font-semibold tracking-[-0.04em]">
                    17%
                  </div>
                  <div className="mt-2 text-sm font-semibold text-white/80">
                    Time Savings
                  </div>
                  <div className="mt-3 text-sm text-white/60">
                    Average reduction in daily commute time.
                  </div>
                </GlassCard>
              </motion.div>
              <motion.div {...reveal(0.1)} className="h-full">
                <GlassCard className="h-full p-6">
                  <div className="text-4xl font-semibold tracking-[-0.04em]">
                    Real-time
                  </div>
                  <div className="mt-2 text-sm font-semibold text-white/80">
                    Load Balancing
                  </div>
                  <div className="mt-3 text-sm text-white/60">
                    Proactive route redistribution across the whole city.
                  </div>
                </GlassCard>
              </motion.div>
            </div>
          </section>

          <section id="compare" className="mt-16 sm:mt-24">
            <motion.div {...reveal(0)} className="mx-auto max-w-4xl">
              <div className="mb-3 flex items-center gap-2 text-sm text-white/60">
                <Globe className="h-4 w-4 text-violet-200" />
                Navetra vs Competitors
              </div>
              <h2 className="text-balance text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                System-wide optimization, not just route suggestions.
              </h2>
              <p className="mt-4 text-pretty text-white/70">
                Competitors optimize the individual driver. Navetra balances the
                whole city&apos;s load to prevent traffic formation.
              </p>
            </motion.div>

            <div className="mt-8 grid gap-4 lg:grid-cols-2">
              <motion.div {...reveal(0)} className="h-full">
                <GlassCard className="h-full p-6">
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-sm font-semibold text-white/80">
                      Google Maps / Waze
                    </div>
                    <Pill tone="slate">Reactive</Pill>
                  </div>
                  <div className="mt-5 grid gap-3 text-sm text-white/70">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 h-2 w-2 rounded-full bg-rose-400" />
                      Responds to existing traffic
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 h-2 w-2 rounded-full bg-amber-400" />
                      Fragmented data perspective
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 h-2 w-2 rounded-full bg-orange-300" />
                      Congestion-first rerouting
                    </div>
                  </div>
                </GlassCard>
              </motion.div>

              <motion.div {...reveal(0.05)} className="h-full">
                <GlassCard className="h-full p-6">
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-sm font-semibold text-white/80">
                      Navetra
                    </div>
                    <Pill tone="violet">Proactive</Pill>
                  </div>
                  <div className="mt-5 grid gap-3 text-sm text-white/70">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 h-2 w-2 rounded-full bg-emerald-300" />
                      Prevents traffic formation
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 h-2 w-2 rounded-full bg-cyan-300" />
                      AI-powered load balancing
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 h-2 w-2 rounded-full bg-violet-300" />
                      System-wide optimization across the entire city
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            </div>
          </section>

          <section id="workflow" className="mt-16 sm:mt-24">
            <motion.div {...reveal(0)} className="mx-auto max-w-4xl">
              <div className="mb-3 flex items-center gap-2 text-sm text-white/60">
                <Cpu className="h-4 w-4 text-violet-200" />
                Technical Workflow
              </div>
              <h2 className="text-balance text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                From IoT signals to predictive guidance.
              </h2>
            </motion.div>

            <motion.div {...reveal(0.1)} className="mt-8">
              <GlassCard className="p-6">
                <div className="grid gap-4 lg:grid-cols-4">
                  <Step
                    icon={<Radio className="h-5 w-5 text-cyan-200" />}
                    title="IoT Data"
                    desc="Sensors, signals, fleet telemetry, incidents."
                  />
                  <Step
                    icon={<Network className="h-5 w-5 text-violet-200" />}
                    title="GNN/TFT Processing"
                    desc="Spatial + temporal inference for congestion prediction."
                  />
                  <Step
                    icon={<Cloud className="h-5 w-5 text-white/80" />}
                    title="Cloud Infrastructure"
                    desc="Scalable orchestration for real-time decisions."
                  />
                  <Step
                    icon={<Route className="h-5 w-5 text-emerald-200" />}
                    title="Predictive Guidance"
                    desc="Preemptive balancing across corridors and districts."
                  />
                </div>
              </GlassCard>
            </motion.div>
          </section>

          <footer className="mt-16 border-t border-white/10 pt-10 text-center text-sm text-white/60 sm:mt-24">
            <div className="mx-auto max-w-4xl">
              Navetra — AI-driven predictive traffic balancing.
            </div>
          </footer>
        </main>
      </div>
    </div>
  )
}

function Step({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode
  title: string
  desc: string
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <div className="flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04]">
          {icon}
        </div>
        <div className="text-sm font-semibold">{title}</div>
      </div>
      <div className="mt-3 text-sm text-white/70">{desc}</div>
    </div>
  )
}

export default App
