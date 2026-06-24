import { motion } from "framer-motion";
import { ActivityLog } from "../data/mockData";

const typeColors: Record<ActivityLog["type"], string> = {
  veille: "bg-[#FFDB58]/20 text-[#FFDB58]",
  resume: "bg-[#8B0000]/30 text-[#FAF3E0]",
  generation: "bg-green-500/20 text-green-400",
  systeme: "bg-blue-500/20 text-blue-400",
};

const typeLabels: Record<ActivityLog["type"], string> = {
  veille: "Veille",
  resume: "Resume",
  generation: "Generation",
  systeme: "Systeme",
};

interface ActivityFeedProps {
  logs: ActivityLog[];
}

export default function ActivityFeed({ logs }: ActivityFeedProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-2xl border border-[#FAF3E0]/10 bg-[#FAF3E0]/5 backdrop-blur-sm p-4 sm:p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-[#FAF3E0] font-semibold text-base sm:text-lg">Journal d activite</h3>
          <p className="text-[#FAF3E0]/50 text-xs sm:text-sm">Dernieres actions de l agent</p>
        </div>
        <motion.span
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-green-500/10 text-green-400 text-xs font-medium"
          animate={{ opacity: [1, 0.6, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
          En direct
        </motion.span>
      </div>

      <div className="space-y-1 max-h-80 overflow-y-auto pr-1 custom-scrollbar">
        {logs.map((log, i) => (
          <motion.div
            key={log.id}
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="group flex items-start gap-3 sm:gap-4 p-3 rounded-xl hover:bg-[#FAF3E0]/5 transition-colors"
          >
            <div className="relative shrink-0 mt-1">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${typeColors[log.type]}`}>
                {typeLabels[log.type].charAt(0)}
              </div>
              {i < logs.length - 1 && (
                <div className="absolute top-9 left-1/2 -translate-x-1/2 w-px h-6 bg-[#FAF3E0]/10" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 mb-0.5">
                <p className="text-[#FAF3E0] text-sm font-medium truncate">{log.action}</p>
                <span className="text-[#FAF3E0]/30 text-xs shrink-0">{log.time}</span>
              </div>
              <p className="text-[#FAF3E0]/50 text-xs sm:text-sm">{log.detail}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
