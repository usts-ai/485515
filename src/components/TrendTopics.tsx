import { motion } from "framer-motion";
import { TrendTopic } from "../data/mockData";

interface TrendTopicsProps {
  topics: TrendTopic[];
}

export default function TrendTopics({ topics }: TrendTopicsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-2xl border border-[#FAF3E0]/10 bg-[#FAF3E0]/5 backdrop-blur-sm p-4 sm:p-6"
    >
      <div className="mb-6">
        <h3 className="text-[#FAF3E0] font-semibold text-base sm:text-lg">Tendances detectees</h3>
        <p className="text-[#FAF3E0]/50 text-xs sm:text-sm">Sujets emergents par score de pertinence</p>
      </div>

      <div className="space-y-4">
        {topics.map((topic, i) => (
          <motion.div
            key={topic.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="group"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-[#FFDB58] font-bold text-sm w-5 shrink-0">{i + 1}</span>
                <span className="text-[#FAF3E0] text-sm font-medium truncate">{topic.name}</span>
              </div>
              <div className="flex items-center gap-3 shrink-0 ml-2">
                <span className="text-green-400 text-xs font-medium">+{topic.growth}%</span>
                <span className="text-[#FAF3E0]/50 text-xs">{topic.sources} src.</span>
              </div>
            </div>
            <div className="relative h-2 rounded-full bg-[#FAF3E0]/10 overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#8B0000] to-[#FFDB58]"
                initial={{ width: 0 }}
                whileInView={{ width: `${topic.score}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
