import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const filters = ["Tous", "Veille", "Resumes", "Contenus", "Politique", "Technologie"];

export default function SearchPanel() {
  const [query, setQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("Tous");
  const [focused, setFocused] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-2xl border border-[#FAF3E0]/10 bg-[#FAF3E0]/5 backdrop-blur-sm p-4 sm:p-6"
    >
      <h3 className="text-[#FAF3E0] font-semibold text-base sm:text-lg mb-1">Recherche de contenu</h3>
      <p className="text-[#FAF3E0]/50 text-xs sm:text-sm mb-4">Filtrez et explorez les articles pertinents</p>

      <motion.div
        className={`relative flex items-center rounded-xl border transition-all duration-300 ${
          focused ? "border-[#FFDB58]/50 bg-[#FFDB58]/5 shadow-lg shadow-[#FFDB58]/10" : "border-[#FAF3E0]/10 bg-[#1C1C1C]/50"
        }`}
        animate={focused ? { scale: 1.01 } : { scale: 1 }}
      >
        <svg className="w-5 h-5 text-[#FAF3E0]/40 ml-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Rechercher un article, un theme ou une source..."
          className="w-full bg-transparent px-4 py-3.5 text-sm text-[#FAF3E0] placeholder-[#FAF3E0]/30 outline-none"
        />
        <AnimatePresence>
          {query && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => setQuery("")}
              className="mr-3 p-1.5 rounded-lg text-[#FAF3E0]/40 hover:text-[#FAF3E0] hover:bg-[#FAF3E0]/10 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>

      <div className="flex flex-wrap gap-2 mt-4">
        {filters.map((filter) => (
          <motion.button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all ${
              activeFilter === filter
                ? "bg-[#8B0000]/40 text-[#FFDB58] border border-[#8B0000]/50"
                : "bg-[#FAF3E0]/5 text-[#FAF3E0]/50 border border-transparent hover:border-[#FAF3E0]/10 hover:text-[#FAF3E0]/70"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {filter}
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {query && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 pt-4 border-t border-[#FAF3E0]/10 overflow-hidden"
          >
            <p className="text-[#FAF3E0]/50 text-xs sm:text-sm">
              <span className="text-[#FFDB58] font-medium">3 resultats</span> pour &quot;{query}&quot;
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
