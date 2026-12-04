import { useEffect, useMemo, useRef, useState } from 'react';
import * as d3 from 'd3';
import { AnimatePresence, motion } from 'motion/react';
import { RADAR_AXES, RADAR_SCENARIOS } from '../data/portfolioData';

const SVG_SIZE = 460;
const CENTER = SVG_SIZE / 2;
const MAX_RADIUS = 152;
const LEVELS = [20, 40, 60, 80, 100];
const LUXURY_EASE = [0.19, 1, 0.22, 1] as const;

export default function TelemetryMatrixD3() {
  const [activeScenarioId, setActiveScenarioId] = useState<string>(RADAR_SCENARIOS[0].id);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [pinnedIndex, setPinnedIndex] = useState<number>(0);

  const activeScenario = useMemo(
    () => RADAR_SCENARIOS.find((s) => s.id === activeScenarioId) ?? RADAR_SCENARIOS[0],
    [activeScenarioId]
  );

  const [displayScores, setDisplayScores] = useState<number[]>(activeScenario.scores);
  const currentScoresRef = useRef<number[]>(activeScenario.scores);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const fromScores = currentScoresRef.current.slice();
    const toScores = activeScenario.scores;

    if (prefersReducedMotion) {
      currentScoresRef.current = toScores.slice();
      setDisplayScores(toScores.slice());
      return;
    }

    const interpolators = toScores.map((target, i) =>
      d3.interpolateNumber(fromScores[i] ?? target, target)
    );
    const duration = 380;
    let startTime: number | null = null;
    let rafId = 0;

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = d3.easeCubicOut(t);

      const next = interpolators.map((interp) => interp(eased));
      currentScoresRef.current = next;
      setDisplayScores(next);

      if (t < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [activeScenario]);

  const activeAxisIndex = hoveredIndex !== null ? hoveredIndex : pinnedIndex;
  const activeAxis = RADAR_AXES[activeAxisIndex];
  const activeScore = activeScenario.scores[activeAxisIndex];

  const rScale = useMemo(() => d3.scaleLinear().domain([0, 100]).range([0, MAX_RADIUS]), []);
  const angleSlice = (Math.PI * 2) / RADAR_AXES.length;

  const radarPath = useMemo(() => {
    const lineRadial = d3
      .lineRadial<number>()
      .radius((d) => rScale(d))
      .angle((_, i) => i * angleSlice)
      .curve(d3.curveLinearClosed);

    return lineRadial(displayScores) ?? '';
  }, [displayScores, angleSlice, rScale]);

  const levelPolygons = useMemo(() => {
    const lineRadial = d3
      .lineRadial<number>()
      .radius((d) => rScale(d))
      .angle((_, i) => i * angleSlice)
      .curve(d3.curveLinearClosed);

    return LEVELS.map((level) => ({
      level,
      path: lineRadial(RADAR_AXES.map(() => level)) ?? '',
    }));
  }, [angleSlice, rScale]);

  const vertices = useMemo(() => {
    return RADAR_AXES.map((axis, idx) => {
      const score = displayScores[idx] ?? activeScenario.scores[idx];
      const angle = idx * angleSlice - Math.PI / 2;
      const r = rScale(score);
      const x = CENTER + Math.cos(angle) * r;
      const y = CENTER + Math.sin(angle) * r;

      const outerX = CENTER + Math.cos(angle) * MAX_RADIUS;
      const outerY = CENTER + Math.sin(angle) * MAX_RADIUS;

      const labelR = MAX_RADIUS + 34;
      const labelX = CENTER + Math.cos(angle) * labelR;
      const labelY = CENTER + Math.sin(angle) * labelR;

      let textAnchor: 'start' | 'middle' | 'end' = 'middle';
      if (Math.cos(angle) > 0.25) textAnchor = 'start';
      else if (Math.cos(angle) < -0.25) textAnchor = 'end';

      return {
        idx,
        axis,
        score: activeScenario.scores[idx],
        x,
        y,
        outerX,
        outerY,
        labelX,
        labelY,
        textAnchor,
      };
    });
  }, [displayScores, activeScenario.scores, angleSlice, rScale]);

  const averageScore = useMemo(() => {
    const sum = activeScenario.scores.reduce((acc, v) => acc + v, 0);
    return (sum / activeScenario.scores.length).toFixed(1);
  }, [activeScenario.scores]);

  return (
    <section id="matriz-d3" className="relative py-28 sm:py-36 border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Spring layoutId Scenario Switcher */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: LUXURY_EASE }}
          className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#CBD5E1]/60" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#CBD5E1] uppercase">
                Telemetria de Competências · D3.js
              </span>
            </div>
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-[-0.025em] text-[#FAFAFA] sm:text-4xl">
              Matriz de Telemetria{' '}
              <span className="font-editorial italic font-medium text-[#F3D89B] text-[1.1em]">
                Interativa
              </span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#A1A1AA]">
              Alterne o cenário e passe o cursor sobre os vértices do radar para inspecionar a
              pontuação e a evidência empírica de cada eixo.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Cenários da matriz de telemetria"
            className="inline-flex flex-wrap gap-1 rounded-lg border border-white/[0.08] bg-[#111114]/90 p-1"
          >
            {RADAR_SCENARIOS.map((scenario) => {
              const isActive = scenario.id === activeScenario.id;
              return (
                <button
                  key={scenario.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveScenarioId(scenario.id)}
                  className={`relative min-h-[40px] rounded-md px-3.5 py-2 text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B86B] ${
                    isActive ? 'text-[#09090B] font-semibold' : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="scenarioActiveTab"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-md bg-[#E2B86B]"
                    />
                  )}
                  <span className="relative z-10">{scenario.name}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Split Instrument Stage */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left: Precision D3.js Polar Radar SVG */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: LUXURY_EASE }}
            className="surface-carbon lg:col-span-6 flex flex-col items-center justify-center rounded-2xl p-5 sm:p-8"
          >
            <div className="flex w-full items-center justify-between border-b border-white/[0.06] pb-3.5 mb-3">
              <span className="font-mono text-[10.5px] tracking-[0.16em] text-[#A1A1AA]">
                RADAR POLAR · 6 EIXOS
              </span>
              <span className="font-mono text-xs text-[#F3D89B] tabular-nums">
                MÉDIA <span className="font-semibold">{averageScore}</span>/100
              </span>
            </div>

            <div className="w-full max-w-[460px]">
              <svg
                viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`}
                role="img"
                aria-label={`Gráfico radar D3.js para ${activeScenario.name}`}
                className="h-auto w-full overflow-visible select-none"
              >
                <defs>
                  <radialGradient id="radarFillGradient" cx="50%" cy="50%" r="55%">
                    <stop offset="0%" stopColor="#F3D89B" stopOpacity="0.26" />
                    <stop offset="70%" stopColor="#E2B86B" stopOpacity="0.14" />
                    <stop offset="100%" stopColor="#CBD5E1" stopOpacity="0.06" />
                  </radialGradient>
                  <filter id="vertexGlow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="3.2" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                <circle
                  cx={CENTER}
                  cy={CENTER}
                  r={MAX_RADIUS + 10}
                  fill="none"
                  stroke="rgba(255,255,255,0.05)"
                  strokeWidth={1}
                  strokeDasharray="2 6"
                />

                <g transform={`translate(${CENTER}, ${CENTER})`}>
                  {levelPolygons.map(({ level, path }) => (
                    <g key={level}>
                      <path
                        d={path}
                        fill="none"
                        stroke={level === 100 ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.06)'}
                        strokeWidth={level === 100 ? 1.1 : 0.9}
                        strokeDasharray={level === 100 ? undefined : '2 4'}
                      />
                      <text
                        x={5}
                        y={-rScale(level) + 3}
                        className="fill-[#71717A] font-mono text-[8.5px]"
                      >
                        {level}
                      </text>
                    </g>
                  ))}
                </g>

                {vertices.map((v) => {
                  const isHighlighted = activeAxisIndex === v.idx;
                  return (
                    <line
                      key={`spoke-${v.axis.id}`}
                      x1={CENTER}
                      y1={CENTER}
                      x2={v.outerX}
                      y2={v.outerY}
                      stroke={isHighlighted ? 'rgba(243, 216, 155, 0.7)' : 'rgba(255, 255, 255, 0.08)'}
                      strokeWidth={isHighlighted ? 1.4 : 0.9}
                      className="transition-colors duration-200"
                    />
                  );
                })}

                <g transform={`translate(${CENTER}, ${CENTER})`}>
                  <path
                    d={radarPath}
                    fill="url(#radarFillGradient)"
                    stroke="#E2B86B"
                    strokeWidth={1.75}
                    strokeLinejoin="round"
                  />
                </g>

                {vertices.map((v) => {
                  const isSelected = activeAxisIndex === v.idx;
                  return (
                    <g key={v.axis.id}>
                      <text
                        x={v.labelX}
                        y={v.labelY}
                        textAnchor={v.textAnchor}
                        dominantBaseline="middle"
                        className={`font-mono text-[10px] transition-colors duration-150 cursor-pointer ${
                          isSelected
                            ? 'fill-[#F3D89B] font-semibold'
                            : 'fill-[#A1A1AA] hover:fill-[#FAFAFA]'
                        }`}
                        onMouseEnter={() => setHoveredIndex(v.idx)}
                        onMouseLeave={() => setHoveredIndex(null)}
                        onClick={() => setPinnedIndex(v.idx)}
                      >
                        {v.axis.shortLabel}
                      </text>

                      {isSelected && (
                        <circle
                          cx={v.x}
                          cy={v.y}
                          r={11}
                          fill="rgba(226, 184, 107, 0.14)"
                          stroke="rgba(243, 216, 155, 0.65)"
                          strokeWidth={1}
                        />
                      )}

                      <circle
                        cx={v.x}
                        cy={v.y}
                        r={isSelected ? 5.5 : 4}
                        fill={isSelected ? '#FAFAFA' : '#E2B86B'}
                        stroke="#09090B"
                        strokeWidth={1.75}
                        filter={isSelected ? 'url(#vertexGlow)' : undefined}
                        className="pointer-events-none"
                      />

                      <circle
                        cx={v.x}
                        cy={v.y}
                        r={22}
                        fill="transparent"
                        tabIndex={0}
                        role="button"
                        aria-label={`${v.axis.label}: ${v.score} de 100`}
                        className="cursor-pointer focus:outline-none"
                        onMouseEnter={() => setHoveredIndex(v.idx)}
                        onMouseLeave={() => setHoveredIndex(null)}
                        onFocus={() => setHoveredIndex(v.idx)}
                        onBlur={() => setHoveredIndex(null)}
                        onClick={() => setPinnedIndex(v.idx)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setPinnedIndex(v.idx);
                          }
                        }}
                      />
                    </g>
                  );
                })}
              </svg>
            </div>
          </motion.div>

          {/* Right: Animated Evidence Readout */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: LUXURY_EASE }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div className="border-b border-white/[0.08] pb-7 min-h-[172px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeScenario.id}-${activeAxis.id}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: LUXURY_EASE }}
                >
                  <div className="flex items-end justify-between gap-6">
                    <div>
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#CBD5E1]">
                        {hoveredIndex !== null ? 'Inspeção Ativa' : 'Eixo Selecionado'}
                      </span>
                      <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#FAFAFA] sm:text-3xl">
                        {activeAxis.label}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#71717A]">{activeScenario.subtitle}</p>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="font-mono text-4xl font-light tracking-tight text-[#F3D89B] tabular-nums sm:text-5xl">
                        {activeScore}
                        <span className="text-sm font-normal text-[#71717A]">/100</span>
                      </div>
                    </div>
                  </div>

                  <p className="mt-6 text-sm leading-relaxed text-[#A1A1AA] sm:text-[15px]">
                    {activeAxis.evidenceByScenario[activeScenario.id]}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Clean Hairline Axis Selector List */}
            <div className="mt-6 divide-y divide-white/[0.06]">
              {RADAR_AXES.map((axis, idx) => {
                const score = activeScenario.scores[idx];
                const isCurrent = activeAxisIndex === idx;
                return (
                  <button
                    key={axis.id}
                    type="button"
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    onClick={() => setPinnedIndex(idx)}
                    className="group w-full py-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E2B86B]"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={`text-sm transition-colors ${
                          isCurrent
                            ? 'font-medium text-[#F3D89B]'
                            : 'text-[#A1A1AA] group-hover:text-[#FAFAFA]'
                        }`}
                      >
                        {axis.label}
                      </span>
                      <span
                        className={`font-mono text-xs tabular-nums transition-colors ${
                          isCurrent ? 'font-semibold text-[#FAFAFA]' : 'text-[#71717A]'
                        }`}
                      >
                        {score}
                      </span>
                    </div>
                    <div className="mt-2 h-[2px] w-full overflow-hidden bg-white/[0.06]">
                      <div
                        className={`h-full transition-all duration-300 ${
                          isCurrent
                            ? 'bg-gradient-to-r from-[#E2B86B] to-[#FAFAFA]'
                            : 'bg-[#E2B86B]/40 group-hover:bg-[#E2B86B]/75'
                        }`}
                        style={{ width: `${score}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
