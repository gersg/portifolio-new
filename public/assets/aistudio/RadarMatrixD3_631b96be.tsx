import React, { useEffect, useRef, useState } from "react";
import * as d3 from "d3";
import { motion } from "framer-motion";
import { RADAR_SCENARIOS, RadarScenario } from "../data/portfolioData";

export const RadarMatrixD3: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [selectedId, setSelectedId] = useState<string>(RADAR_SCENARIOS[0].id);
  const [activeMetric, setActiveMetric] = useState<RadarScenario["metrics"][0] | null>(null);

  const currentScenario =
    RADAR_SCENARIOS.find((s) => s.id === selectedId) ?? RADAR_SCENARIOS[0];

  useEffect(() => {
    const svgNode = svgRef.current;
    if (!svgNode) return;

    const metrics = currentScenario.metrics;
    const size = 420;
    const margin = 64;
    const radius = size / 2 - margin;
    const step = (Math.PI * 2) / metrics.length;

    const svg = d3.select(svgNode);
    svg.selectAll("*").remove();

    const g = svg
      .attr("viewBox", `0 0 ${size} ${size}`)
      .append("g")
      .attr("transform", `translate(${size / 2}, ${size / 2})`);

    const rScale = d3.scaleLinear().domain([0, 100]).range([0, radius]);

    // Círculos concêntricos discretos
    [40, 70, 100].forEach((level) => {
      g.append("circle")
        .attr("r", rScale(level))
        .attr("fill", "none")
        .attr("stroke", "rgba(255, 255, 255, 0.07)")
        .attr("stroke-dasharray", level === 100 ? "none" : "2,4");
    });

    // Eixos e legendas
    metrics.forEach((item, idx) => {
      const angle = idx * step - Math.PI / 2;
      const x2 = rScale(100) * Math.cos(angle);
      const y2 = rScale(100) * Math.sin(angle);

      g.append("line")
        .attr("x1", 0)
        .attr("y1", 0)
        .attr("x2", x2)
        .attr("y2", y2)
        .attr("stroke", "rgba(255, 255, 255, 0.09)");

      const lx = rScale(116) * Math.cos(angle);
      const ly = rScale(116) * Math.sin(angle);

      g.append("text")
        .attr("x", lx)
        .attr("y", ly)
        .attr("text-anchor", Math.abs(lx) < 8 ? "middle" : lx > 0 ? "start" : "end")
        .attr("dominant-baseline", "middle")
        .attr("fill", "#8E99AD")
        .style("font-size", "10.5px")
        .style("font-family", "JetBrains Mono, monospace")
        .text(item.axis);
    });

    // Polígono principal
    const lineGenerator = d3
      .lineRadial<RadarScenario["metrics"][0]>()
      .radius((d) => rScale(d.score))
      .angle((_, i) => i * step)
      .curve(d3.curveLinearClosed);

    g.append("path")
      .datum(metrics)
      .attr("d", lineGenerator)
      .attr("fill", "rgba(229, 169, 60, 0.16)")
      .attr("stroke", "#E5A93C")
      .attr("stroke-width", 1.8);

    // Pontos interativos
    g.selectAll(".axis-dot")
      .data(metrics)
      .enter()
      .append("circle")
      .attr("class", "axis-dot")
      .attr("cx", (d, i) => rScale(d.score) * Math.cos(i * step - Math.PI / 2))
      .attr("cy", (d, i) => rScale(d.score) * Math.sin(i * step - Math.PI / 2))
      .attr("r", 5)
      .attr("fill", "#FCD34D")
      .attr("stroke", "#07090E")
      .attr("stroke-width", 1.5)
      .style("cursor", "pointer")
      .on("mouseenter", function (_, d) {
        d3.select(this).transition().duration(150).attr("r", 7.5);
        setActiveMetric(d);
      })
      .on("mouseleave", function () {
        d3.select(this).transition().duration(150).attr("r", 5);
      });
  }, [currentScenario]);

  const highlighted = activeMetric ?? currentScenario.metrics[0];

  return (
    <section id="matriz" className="border-b border-white/[0.05] py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#E5A93C]">
              Matriz de Atuação • D3.js
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F4F6F9]">
              Equilíbrio entre visão comercial e execução técnica.
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#8E99AD]">
              {currentScenario.caption} Passe o cursor sobre os vértices do gráfico para ler cada frente.
            </p>

            <div className="flex flex-wrap gap-2.5">
              {RADAR_SCENARIOS.map((scenario) => {
                const active = scenario.id === selectedId;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(scenario.id);
                      setActiveMetric(null);
                    }}
                    className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                      active
                        ? "bg-[#E5A93C] text-[#07090E]"
                        : "border border-white/10 bg-white/[0.03] text-[#8E99AD] hover:text-[#F4F6F9]"
                    }`}
                  >
                    {scenario.label}
                  </button>
                );
              })}
            </div>

            <motion.div
              key={`${selectedId}-${highlighted.axis}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="editorial-card rounded-2xl p-5"
            >
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="text-[#FCD34D]">{highlighted.axis}</span>
                <span className="text-[#8E99AD]">{highlighted.score} / 100</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[#F4F6F9]/90">
                {highlighted.note}
              </p>
            </motion.div>
          </div>

          <div className="lg:col-span-6 flex justify-center">
            <div className="editorial-card w-full max-w-[430px] rounded-3xl p-4">
              <svg ref={svgRef} className="h-auto w-full overflow-visible" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
