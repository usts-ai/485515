import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const words = ["Automatisez", "votre", "redaction", "media"];

  return (
    <section ref={ref} className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center overflow-hidden pt-28 sm:pt-32 pb-16">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=1920&h=1080&fit=crop"
          alt=""
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C1C1C] via-[#1C1C1C]/90 to-[#1C1C1C]" />
      </div>

      <motion.div
        className="absolute top-1/4 -left-20 w-72 h-72 rounded-full bg-[#8B0000]/20 blur-3xl"
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 -right-20 w-96 h-96 rounded-full bg-[#FFDB58]/10 blur-3xl"
        animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div style={{ y, opacity }} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#FFDB58]/30 bg-[#FFDB58]/10 mb-6 sm:mb-8"
            >
              <motion.span
                className="w-2 h-2 rounded-full bg-[#FFDB58]"
                animate={{ scale: [1, 1.4, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <span className="text-[#FFDB58] text-xs sm:text-sm font-medium">Agent IA nouvelle generation</span>
            </motion.div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              {words.map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className={`inline-block mr-2 sm:mr-3 ${
                    i === 0 ? "text-[#FFDB58]" : i === 3 ? "text-transparent bg-clip-text bg-gradient-to-r from-[#8B0000] to-[#FFDB58]" : "text-[#FAF3E0]"
                  }`}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="text-[#FAF3E0]/60 text-base sm:text-lg leading-relaxed max-w-lg mb-8"
            >
              Collectez, analysez et produisez du contenu editorial en temps reel.
              Veille intelligente, resumes automatiques et generation assistee par IA.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="flex flex-wrap gap-3 sm:gap-4"
            >
              <motion.button
                className="px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl font-semibold text-sm sm:text-base bg-gradient-to-r from-[#8B0000] to-[#8B0000]/80 text-[#FAF3E0] shadow-xl shadow-[#8B0000]/30"
                whileHover={{ scale: 1.05, boxShadow: "0 12px 40px rgba(139,0,0,0.4)" }}
                whileTap={{ scale: 0.97 }}
              >
                Explorer le tableau de bord
              </motion.button>
              <motion.button
                className="px-6 sm:px-8 py-3 sm:py-3.5 rounded-xl font-semibold text-sm sm:text-base border border-[#FAF3E0]/20 text-[#FAF3E0]/80 hover:border-[#FFDB58]/40 hover:text-[#FFDB58] transition-colors"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Voir la demo
              </motion.button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative hidden sm:block"
          >
            <div className="relative rounded-2xl border border-[#FAF3E0]/10 bg-[#FAF3E0]/5 backdrop-blur-sm p-4 sm:p-6 shadow-2xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-[#FFDB58]/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="ml-2 text-[#FAF3E0]/40 text-xs">agent.media — terminal</span>
              </div>
              <div className="space-y-3 font-mono text-xs sm:text-sm">
                {[
                  { text: "> Initialisation de la veille...", color: "text-[#FAF3E0]/50" },
                  { text: "> 86 sources connectees", color: "text-green-400" },
                  { text: "> Analyse NLP en cours...", color: "text-[#FFDB58]" },
                  { text: "> 47 articles detectes", color: "text-[#FAF3E0]/70" },
                  { text: "> Generation du resume #1563", color: "text-[#FAF3E0]/70" },
                  { text: "> Qualite validee : 94%", color: "text-green-400" },
                ].map((line, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.2 + i * 0.3 }}
                    className={line.color}
                  >
                    {line.text}
                    {i === 5 && (
                      <motion.span
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ duration: 0.8, repeat: Infinity }}
                        className="inline-block w-2 h-4 bg-[#FFDB58] ml-1 align-middle"
                      />
                    )}
                  </motion.p>
                ))}
              </div>
            </div>

            <motion.div
              className="absolute -top-4 -right-4 px-4 py-2 rounded-xl bg-[#FFDB58] text-[#1C1C1C] text-xs font-bold shadow-lg"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              +23% productivite
            </motion.div>
            <motion.div
              className="absolute -bottom-4 -left-4 px-4 py-2 rounded-xl border border-[#8B0000]/50 bg-[#8B0000]/80 text-[#FAF3E0] text-xs font-medium shadow-lg"
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              2 847 articles analyses
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
