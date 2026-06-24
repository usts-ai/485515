import { motion } from "framer-motion";
import { ContentItem } from "../data/mockData";

const statusConfig: Record<ContentItem["status"], { label: string; color: string }> = {
  publie: { label: "Publie", color: "bg-green-500/20 text-green-400 border-green-500/30" },
  brouillon: { label: "Brouillon", color: "bg-[#FAF3E0]/10 text-[#FAF3E0]/60 border-[#FAF3E0]/20" },
  en_cours: { label: "En cours", color: "bg-[#FFDB58]/20 text-[#FFDB58] border-[#FFDB58]/30" },
  valide: { label: "Valide", color: "bg-blue-500/20 text-blue-400 border-blue-500/30" },
};

interface ContentCardsProps {
  items: ContentItem[];
}

export default function ContentCards({ items }: ContentCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
      {items.map((item, i) => (
        <motion.article
          key={item.id}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          whileHover={{ y: -6 }}
          className="group relative rounded-2xl border border-[#FAF3E0]/10 bg-[#FAF3E0]/5 backdrop-blur-sm overflow-hidden cursor-pointer"
        >
          <div className="relative h-40 sm:h-44 overflow-hidden">
            <motion.img
              src={item.image}
              alt=""
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.6 }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C] via-transparent to-transparent" />
            <span className={`absolute top-3 right-3 px-2.5 py-1 rounded-lg text-xs font-medium border ${statusConfig[item.status].color}`}>
              {statusConfig[item.status].label}
            </span>
          </div>

          <div className="p-4 sm:p-5">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[#FFDB58] text-xs font-medium">{item.category}</span>
              <span className="text-[#FAF3E0]/30 text-xs">•</span>
              <span className="text-[#FAF3E0]/40 text-xs">{item.date}</span>
            </div>
            <h4 className="text-[#FAF3E0] font-semibold text-sm sm:text-base leading-snug mb-2 group-hover:text-[#FFDB58] transition-colors line-clamp-2">
              {item.title}
            </h4>
            <p className="text-[#FAF3E0]/50 text-xs sm:text-sm leading-relaxed line-clamp-2 mb-3">
              {item.excerpt}
            </p>
            <div className="flex items-center justify-between">
              <span className="text-[#FAF3E0]/40 text-xs">{item.source}</span>
              <motion.span
                className="text-[#FFDB58] text-xs font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                Voir
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </motion.span>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
