import { useMemo, useState } from 'react';
import * as d3 from 'd3';
import { motion } from 'motion/react';
import { Activity, ShieldCheck } from 'lucide-react';
import { RADAR_AXES, RADAR_SCENARIOS } from '../data/portfolioData';

const SVG_SIZE = 460;
const CENTER = SVG_SIZE / 2;
const MAX_RADIUS = 152;
const LEVELS = [20, 40, 60, 80, 100];

export default function TelemetryMatrixD3() {
  const [activeScenarioId, setActiveScenarioId] = useState<string>(RADAR_SCENARIOS[0].id);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [pinnedIndex, setPinnedIndex] = useState<number>(0);

  const activeScenario = useMemo(
    () => RADAR_SCENARIOS.find((s) => s.id === activeScenarioId) ?? RADAR_SCENARIOS[0],
    [activeScenarioId]
  );

  const activeAxisIndex = hoveredIndex !== null ? hoveredIndex : pinnedIndex;
  const activeAxis = RADAR_AXES[activeAxisIndex];
  const activeScore = activeScenario.scores[activeAxisIndex];

  // D3 radial scale & generator
  const rScale = useMemo(
    () => d3.scaleLinear().domain([0, 100]).range([0, MAX_RADIUS]),
    []
  );

  const angleSlice = (Math.PI * 2) / RADAR_AXES.length;

  const radarPath = useMemo(() => {
    const lineRadial = d3
      .lineRadial<number>()
      .radius((d) => rScale(d))
      .angle((_, i) => i * angleSlice)
      .curve(d3.curveLinearClosed);

    return lineRadial(activeScenario.scores) ?? '';
  }, [activeScenario.scores, angleSlice, rScale]);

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
      const score = activeScenario.scores[idx];
      // D3 lineRadial uses 0 rad at 12 o'clock (top) moving clockwise
      const angle = idx * angleSlice - Math.PI / 2;
      const r = rScale(score);
      const x = CENTER + Math.cos(angle) * r;
      const y = CENTER + Math.sin(angle) * r;

      const outerR = MAX_RADIUS;
      const outerX = CENTER + Math.cos(angle) * outerR;
      const outerY = CENTER + Math.sin(angle) * outerR;

      const labelR = MAX_RADIUS + 34;
      const labelX = CENTER + Math.cos(angle) * labelR;
      const labelY = CENTER + Math.sin(angle) * labelR;

      let textAnchor: 'start' | 'middle' | 'end' = 'middle';
      if (Math.cos(angle) > 0.25) textAnchor = 'start';
      else if (Math.cos(angle) < -0.25) textAnchor = 'end';

      return {
        idx,
        axis,
        score,
        x,
        y,
        outerX,
        outerY,
        labelX,
        labelY,
        textAnchor,
      };
    });
  }, [activeScenario.scores, angleSlice, rScale]);

  const averageScore = useMemo(() => {
    const sum = activeScenario.scores.reduce((acc, v) => acc + v, 0);
    return (sum / activeScenario.scores.length).toFixed(1);
  }, [activeScenario.scores]);

  return (
    <section id="matriz-d3" className="relative py-24 sm:py-28 border-t border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Scenario Switcher */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-[0.16em] text-sky-400">
              02. TELEMETRIA DE COMPETÊNCIAS (D3.JS)
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl">
              Matriz de Telemetria Interativa
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Alterne entre os cenários estratégicos e passe o cursor sobre os vértices do radar
              D3.js para inspecionar a pontuação e a evidência empírica de cada eixo.
            </p>
          </div>

          {/* Interactive Scenario Filter Buttons */}
          <div
            role="tablist"
            aria-label="Cenários da matriz de telemetria"
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-white/[0.08] bg-[#0e1422]/90 p-1.5"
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
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                    isActive
                      ? 'bg-gradient-to-r from-amber-600 to-amber-500 text-slate-950 font-semibold shadow-[0_0_20px_rgba(217,119,6,0.28)]'
                      : 'text-slate-300 hover:bg-white/[0.05] hover:text-slate-100'
                  }`}
                >
                  {scenario.name}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Main Split: D3 Polar Radar (Left) + Dynamic Evidence Panel (Right) */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: D3.js SVG Radar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="glass-obsidian lg:col-span-6 flex flex-col items-center justify-center rounded-2xl p-4 sm:p-6"
          >
            <div className="flex w-full items-center justify-between border-b border-white/[0.06] pb-3 mb-2">
              <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
                <Activity className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                <span>D3 RADAR POLAR · 6 EIXOS</span>
              </div>
              <div className="font-mono text-xs text-amber-300 tabular-nums">
                ÍNDICE MÉDIO: <span className="font-semibold">{averageScore}</span>/100
              </div>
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
                    <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.34" />
                    <stop offset="65%" stopColor="#D97706" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.12" />
                  </radialGradient>
                  <filter id="vertexGlow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="3.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Concentric Polygonal Grid Rings */}
                <g transform={`translate(${CENTER}, ${CENTER})`}>
                  {levelPolygons.map(({ level, path }) => (
                    <g key={level}>
                      <path
                        d={path}
                        fill="none"
                        stroke={level === 100 ? 'rgba(255,255,255,0.16)' : 'rgba(255,255,255,0.08)'}
                        strokeWidth={level === 100 ? 1.25 : 1}
                        strokeDasharray={level === 100 ? undefined : '3 3'}
                      />
                      <text
                        x={4}
                        y={-rScale(level) + 3}
                        className="fill-slate-500 font-mono text-[9px]"
                      >
                        {level}
                      </text>
                    </g>
                  ))}
                </g>

                {/* Radial Spokes */}
                {vertices.map((v) => {
                  const isHighlighted = activeAxisIndex === v.idx;
                  return (
                    <line
                      key={`spoke-${v.axis.id}`}
                      x1={CENTER}
                      y1={CENTER}
                      x2={v.outerX}
                      y2={v.outerY}
                      stroke={isHighlighted ? 'rgba(56, 189, 248, 0.7)' : 'rgba(255, 255, 255, 0.1)'}
                      strokeWidth={isHighlighted ? 1.5 : 1}
                      className="transition-all duration-200"
                    />
                  );
                })}

                {/* D3 lineRadial Data Polygon */}
                <g transform={`translate(${CENTER}, ${CENTER})`}>
                  <path
                    d={radarPath}
                    fill="url(#radarFillGradient)"
                    stroke="#FBBF24"
                    strokeWidth={2}
                    strokeLinejoin="round"
                    className="transition-all duration-300"
                  />
                </g>

                {/* Axis Vertex Labels & Interactive Nodes */}
                {vertices.map((v) => {
                  const isSelected = activeAxisIndex === v.idx;
                  return (
                    <g key={v.axis.id}>
                      {/* Axis Label */}
                      <text
                        x={v.labelX}
                        y={v.labelY}
                        textAnchor={v.textAnchor}
                        dominantBaseline="middle"
                        className={`font-mono text-[10.5px] transition-colors duration-150 cursor-pointer ${
                          isSelected ? 'fill-amber-300 font-semibold' : 'fill-slate-400 hover:fill-slate-200'
                        }`}
                        onMouseEnter={() => setHoveredIndex(v.idx)}
                        onMouseLeave={() => setHoveredIndex(null)}
                        onClick={() => setPinnedIndex(v.idx)}
                      >
                        {v.axis.shortLabel}
                      </text>

                      {/* Selected Glow Halo */}
                      {isSelected && (
                        <circle
                          cx={v.x}
                          cy={v.y}
                          r={12}
                          fill="rgba(56, 189, 248, 0.16)"
                          stroke="rgba(56, 189, 248, 0.7)"
                          strokeWidth={1}
                        />
                      )}

                      {/* Visible Vertex Marker */}
                      <circle
                        cx={v.x}
                        cy={v.y}
                        r={isSelected ? 6.5 : 4.5}
                        fill={isSelected ? '#38BDF8' : '#FBBF24'}
                        stroke="#060911"
                        strokeWidth={2}
                        filter={isSelected ? 'url(#vertexGlow)' : undefined}
                        className="transition-all duration-200 pointer-events-none"
                      />

                      {/* Larger Hit Area for Pointer & Keyboard Focus */}
                      <circle
                        cx={v.x}
                        cy={v.y}
                        r={20}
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

          {/* Right: Dynamic Telemetry & Evidence Side Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="glass-obsidian lg:col-span-6 flex flex-col justify-between rounded-2xl p-6 sm:p-8"
          >
            <div>
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-sky-400">
                    {hoveredIndex !== null ? 'Eixo em Inspeção (Hover)' : 'Eixo Selecionado'}
                  </span>
                  <h3 className="mt-1.5 text-xl font-semibold text-slate-50 sm:text-2xl">
                    {activeAxis.label}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">{activeScenario.subtitle}</p>
                </div>

                <div className="rounded-xl border border-amber-500/30 bg-amber-500/[0.08] px-4 py-2.5 text-right">
                  <div className="font-mono text-[10px] tracking-wider text-amber-300/80">
                    SCORE CALIBRADO
                  </div>
                  <div className="font-mono text-2xl font-semibold text-amber-300 tabular-nums">
                    {activeScore}
                    <span className="text-xs font-normal text-slate-400">/100</span>
                  </div>
                </div>
              </div>

              {/* Real Empirical Evidence for Hovered/Selected Axis */}
              <div className="mt-6 rounded-xl border border-white/[0.08] bg-[#060911]/65 p-5">
                <div className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-emerald-300">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  <span>EVIDÊNCIA EMPÍRICA EM PRODUÇÃO</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-200">
                  {activeAxis.evidenceByScenario[activeScenario.id]}
                </p>
              </div>
            </div>

            {/* Interactive Axis Breakdown List */}
            <div className="mt-7">
              <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-slate-400">
                <span>DISTRIBUIÇÃO DOS 6 EIXOS ({activeScenario.shortName})</span>
                <span>CLIQUE OU PASSE O CURSOR</span>
              </div>
              <div className="space-y-2">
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
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                        isCurrent
                          ? 'border-sky-400/50 bg-sky-500/[0.08]'
                          : 'border-white/[0.06] bg-white/[0.02] hover:border-white/15'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`text-xs font-medium ${
                            isCurrent ? 'text-sky-200' : 'text-slate-300'
                          }`}
                        >
                          {axis.label}
                        </span>
                        <span className="font-mono text-xs font-semibold text-amber-300 tabular-nums">
                          {score}
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            isCurrent
                              ? 'bg-gradient-to-r from-amber-500 to-sky-400'
                              : 'bg-amber-500/70'
                          }`}
                          style={{ width: `${score}%` }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
