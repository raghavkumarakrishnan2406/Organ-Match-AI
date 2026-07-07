"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Activity, HeartPulse, Hospital, Route, UsersRound } from "lucide-react";

const nodes = [
  { id: "D1", x: 14, y: 26, label: "Donor", tone: "rose", icon: HeartPulse },
  { id: "R1", x: 78, y: 20, label: "Recipient", tone: "blue", icon: UsersRound },
  { id: "H1", x: 52, y: 44, label: "Hospital", tone: "sand", icon: Hospital },
  { id: "D2", x: 24, y: 72, label: "Donor", tone: "teal", icon: HeartPulse },
  { id: "R2", x: 84, y: 70, label: "Recipient", tone: "blue", icon: UsersRound },
  { id: "A1", x: 48, y: 82, label: "Route", tone: "violet", icon: Route },
];

const edges = [
  ["D1", "H1"],
  ["H1", "R1"],
  ["D2", "H1"],
  ["H1", "R2"],
  ["D1", "R2"],
  ["D2", "A1"],
  ["A1", "R2"],
];

const toneClasses: Record<string, string> = {
  rose: "border-rose-300/60 bg-rose-300/15 text-rose-100",
  blue: "border-[#7288AE]/70 bg-[#7288AE]/15 text-[#EAF0FF]",
  sand: "border-[#EAE0CF]/70 bg-[#EAE0CF]/15 text-[#FFF8ED]",
  teal: "border-emerald-300/60 bg-emerald-300/15 text-emerald-100",
  violet: "border-violet-300/60 bg-violet-300/15 text-violet-100",
};

function getNode(id: string) {
  const node = nodes.find((item) => item.id === id);

  if (!node) {
    throw new Error(`Unknown graph node: ${id}`);
  }

  return node;
}

export function GraphVisualization() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative min-h-[460px] overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-4 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-6">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(234,224,207,0.16),transparent_32%),radial-gradient(circle_at_70%_80%,rgba(114,136,174,0.22),transparent_38%)]" />
      <div className="absolute inset-x-8 top-8 flex items-center justify-between text-xs uppercase tracking-[0.28em] text-[#EAE0CF]/60">
        <span>Live Graph</span>
        <span>98.7% Confidence</span>
      </div>

      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <linearGradient id="edgeGradient" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="#EAE0CF" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#7288AE" stopOpacity="0.62" />
          </linearGradient>
        </defs>
        {edges.map(([from, to], index) => {
          const start = getNode(from);
          const end = getNode(to);

          return (
            <motion.line
              key={`${from}-${to}`}
              x1={start.x}
              y1={start.y}
              x2={end.x}
              y2={end.y}
              stroke="url(#edgeGradient)"
              strokeWidth="0.32"
              strokeDasharray="2 2"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: 1,
                opacity: [0.28, 0.78, 0.36],
              }}
              transition={{
                duration: reduceMotion ? 0 : 4.2,
                delay: index * 0.18,
                repeat: reduceMotion ? 0 : Infinity,
                repeatType: "mirror",
              }}
            />
          );
        })}
      </svg>

      {nodes.map((node, index) => {
        const Icon = node.icon;

        return (
          <motion.div
            key={node.id}
            className={`absolute flex min-w-24 items-center gap-2 rounded-2xl border px-3 py-2 shadow-lg shadow-black/20 backdrop-blur-md ${toneClasses[node.tone]}`}
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
              transform: "translate(-50%, -50%)",
            }}
            initial={{ opacity: 0, scale: 0.78 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: reduceMotion ? 0 : [0, -7, 0],
            }}
            transition={{
              duration: 0.7,
              delay: index * 0.12,
              y: { duration: 4 + index * 0.2, repeat: Infinity, ease: "easeInOut" },
            }}
          >
            <span className="grid size-8 place-items-center rounded-xl bg-white/10">
              <Icon className="size-4" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.22em] opacity-60">
                {node.id}
              </span>
              <span className="block text-xs font-semibold">{node.label}</span>
            </span>
          </motion.div>
        );
      })}

      <motion.div
        className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/10 bg-[#050816]/75 p-4 shadow-xl backdrop-blur"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
      >
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-white">Match Execution</p>
            <p className="mt-1 text-xs text-[#EAE0CF]/65">BFS path detected, flow capacity updated</p>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-emerald-300/10 px-3 py-1 text-xs font-semibold text-emerald-200">
            <Activity className="size-3.5" aria-hidden="true" />
            Live
          </div>
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#EAE0CF] via-emerald-200 to-[#7288AE]"
            initial={{ width: "18%" }}
            animate={{ width: ["18%", "72%", "94%"] }}
            transition={{ duration: reduceMotion ? 0 : 4, repeat: reduceMotion ? 0 : Infinity }}
          />
        </div>
      </motion.div>
    </div>
  );
}
