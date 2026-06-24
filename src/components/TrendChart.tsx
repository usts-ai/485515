import { useState } from "react";
import { motion } from "framer-motion";
import { TrendPoint } from "../data/mockData";

interface TrendChartProps {
  data: TrendPoint[];
}

const series = [
  { key: "veille" as const, label: "Veille", color: "#FFDB58" },
  { key: "resumes" as const, label: "Resumes", color: "#8B0000" },
  { key: "contenus" as const, label: "Contenus", color: "#FAF3E0" },
];

export default function TrendChart({ data }: TrendChartProps) {
  const [activeSeries, setActiveSeries] = useState<Set<string>>(new Set(["veille", "resumes", "contenus"]));
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const maxVal = Math.max(...data.flatMap((d) => [d.veille, d.resumes, d.contenus]));
  const chartH = 200;
  const chartW = 100;

  const toggleSeries = (key: string) => {
    setActiveSeries((prev) => {
      const next = new Set(prev);
      if (next.has(key)) {
        if (next.size > 1) next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  };

  const getY = (val: number) => chartH - (val / maxVal) * (chartH - 20);

  const buildPath = (key: keyof TrendPoint) => {
    const points = data.map((d, i) => {
      const x = (i / (data.length - 1)) * chartW;
      const y = getY(d[key] as number);
      return `${i === 0 ? "M" : "L"} ${x} ${y}`;
    });
    return points.join(" ");
  };

  const buildArea = (key: keyof TrendPoint) => {
    const linePath = data.map((d, i) => {
      const x = (i / (data.length - 1)) * chartW;
      const y = getY(d[key] as number);
      return `${i === 0 ? "M" : "L"} ${x} ${y}`;
    }).join(" ");
    return `${linePath} L ${chartW} ${chartH} L 0 ${chartH} Z`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-2xl border border-[#FAF3E0]/10 bg-[#FAF3E0]/5 backdrop-blur-sm p-4 sm:p-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-[#FAF3E0] font-semibold text-base sm:text-lg">Activite hebdomadaire</h3>
          <p className="text-[#FAF3E0]/50 text-xs sm:text-sm">Performances de l agent sur 7 jours</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {series.map((s) => (
            <motion.button
              key={s.key}
              onClick={() => toggleSeries(s.key)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeSeries.has(s.key)
                  ? "bg-[#FAF3E0]/10 text-[#FAF3E0]"
                  : "bg-transparent text-[#FAF3E0]/30"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: s.color, opacity: activeSeries.has(s.key) ? 1 : 0.3 }} />
              {s.label}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="relative">
        <svg viewBox={`0 0 ${chartW} ${chartH}`} className="w-full h-48 sm:h-56" preserveAspectRatio="none">
          {[0, 0.25, 0.5, 0.75, 1].map((pct) => (
            <line
              key={pct}
              x1="0"
              y1={chartH * pct}
              x2={chartW}
              y2={chartH * pct}
              stroke="#FAF3E0"
              strokeOpacity={0.06}
              strokeWidth="0.3"
            />
          ))}

          {series.map((s) =>
            activeSeries.has(s.key) ? (
              <motion.path
                key={`area-${s.key}`}
                d={buildArea(s.key)}
                fill={s.color}
                fillOpacity={0.08}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
              />
            ) : null
          )}

          {series.map((s) =>
            activeSeries.has(s.key) ? (
              <motion.path
                key={`line-${s.key}`}
                d={buildPath(s.key)}
                fill="none"
                stroke={s.color}
                strokeWidth="0.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
            ) : null
          )}

          {hoveredIndex !== null && (
            <line
              x1={(hoveredIndex / (data.length - 1)) * chartW}
              y1="0"
              x2={(hoveredIndex / (data.length - 1)) * chartW}
              y2={chartH}
              stroke="#FFDB58"
              strokeOpacity={0.3}
              strokeWidth="0.3"
              strokeDasharray="2 2"
            />
          )}
        </svg>

        <div className="absolute inset-0 flex">
          {data.map((_, i) => (
            <div
              key={i}
              className="flex-1 cursor-crosshair"
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            />
          ))}
        </div>

        {hoveredIndex !== null && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-2 left-1/2 -translate-x-1/2 px-3 py-2 rounded-lg bg-[#1C1C1C]/95 border border-[#FAF3E0]/10 text-xs shadow-xl z-10"
          >
            <p className="text-[#FFDB58] font-medium mb-1">{data[hoveredIndex].label}</p>
            {series.filter((s) => activeSeries.has(s.key)).map((s) => (
              <p key={s.key} className="text-[#FAF3E0]/70">
                {s.label}: <span className="text-[#FAF3E0]">{data[hoveredIndex][s.key]}</span>
              </p>
            ))}
          </motion.div>
        )}
      </div>

      <div className="flex justify-between mt-3 px-1">
        {data.map((d) => (
          <span key={d.label} className="text-[#FAF3E0]/40 text-xs">{d.label}</span>
        ))}
      </div>
    </motion.div>
  );
}
