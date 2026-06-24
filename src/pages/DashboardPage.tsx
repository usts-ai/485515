import { useState, useRef } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import Header from "../components/Header";
import Footer from "../components/Footer";
import HeroSection from "../components/HeroSection";
import StatsGrid from "../components/StatsGrid";
import TrendChart from "../components/TrendChart";
import TrendTopics from "../components/TrendTopics";
import ContentCards from "../components/ContentCards";
import ActivityFeed from "../components/ActivityFeed";
import SearchPanel from "../components/SearchPanel";
import {
  stats,
  trendData,
  contentItems,
  activityLogs,
  trendTopics,
  navSections,
} from "../data/mockData";

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
};

export default function DashboardPage() {
  const [activeSection, setActiveSection] = useState("overview");
  const contentRef = useRef<HTMLDivElement>(null);

  const handleNavigate = (id: string) => {
    setActiveSection(id);
    if (id !== "overview") {
      setTimeout(() => {
        contentRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#1C1C1C] text-[#FAF3E0] overflow-x-hidden">
      <Header activeSection={activeSection} onNavigate={handleNavigate} />

      {activeSection === "overview" && <HeroSection />}

      <main ref={contentRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <section className="mb-8 sm:mb-12">
          <StatsGrid items={stats} />
        </section>

        <div className="flex flex-wrap gap-2 mb-8 sm:mb-10">
          {navSections.map((section) => (
            <motion.button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`relative px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-medium transition-colors ${
                activeSection === section.id
                  ? "text-[#1C1C1C]"
                  : "text-[#FAF3E0]/60 hover:text-[#FAF3E0] border border-[#FAF3E0]/10"
              }`}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              {activeSection === section.id && (
                <motion.span
                  layoutId="section-tab"
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#FFDB58] to-[#FFDB58]/80"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{section.label}</span>
            </motion.button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeSection === "overview" && (
            <motion.div
              key="overview"
              variants={sectionVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-6 sm:space-y-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <TrendChart data={trendData} />
                </div>
                <TrendTopics topics={trendTopics} />
              </div>
              <SearchPanel />
              <div>
                <h3 className="text-[#FAF3E0] font-semibold text-lg sm:text-xl mb-4 sm:mb-6">Contenus recents</h3>
                <ContentCards items={contentItems.slice(0, 2)} />
              </div>
            </motion.div>
          )}

          {activeSection === "veille" && (
            <motion.div
              key="veille"
              variants={sectionVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-6 sm:space-y-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <TrendTopics topics={trendTopics} />
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-2xl border border-[#FAF3E0]/10 overflow-hidden"
                >
                  <img
                    src="https://images.unsplash.com/photo-1495020689067-6bbd81922397?w=800&h=500&fit=crop"
                    alt=""
                    className="w-full h-48 sm:h-64 object-cover"
                  />
                  <div className="p-4 sm:p-6 bg-[#FAF3E0]/5">
                    <h4 className="text-[#FAF3E0] font-semibold mb-2">Veille en temps reel</h4>
                    <p className="text-[#FAF3E0]/50 text-sm leading-relaxed">
                      L agent scrute 86 sources actives pour detecter les tendances emergentes
                      et les sujets pertinents pour votre audience.
                    </p>
                    <div className="flex flex-wrap gap-3 mt-4">
                      {["RSS", "Twitter", "Blogs", "Presse"].map((src) => (
                        <span key={src} className="px-3 py-1 rounded-lg bg-[#8B0000]/20 text-[#FFDB58] text-xs font-medium">
                          {src}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </div>
              <SearchPanel />
            </motion.div>
          )}

          {activeSection === "contenus" && (
            <motion.div
              key="contenus"
              variants={sectionVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-[#FAF3E0] font-semibold text-lg sm:text-xl">Bibliotheque de contenus</h3>
                  <p className="text-[#FAF3E0]/50 text-sm">Articles, resumes et contenus generes par l agent</p>
                </div>
                <motion.button
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#8B0000] to-[#8B0000]/80 text-[#FAF3E0] self-start"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Nouveau contenu
                </motion.button>
              </div>
              <ContentCards items={contentItems} />
            </motion.div>
          )}

          {activeSection === "activite" && (
            <motion.div
              key="activite"
              variants={sectionVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
            >
              <ActivityFeed logs={activityLogs} />
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-[#FAF3E0]/10 bg-[#FAF3E0]/5 backdrop-blur-sm p-4 sm:p-6"
              >
                <h3 className="text-[#FAF3E0] font-semibold text-base sm:text-lg mb-6">Pipeline de traitement</h3>
                <div className="space-y-6">
                  {[
                    { step: "01", title: "Collecte", desc: "Scrutation des sources designees", progress: 100 },
                    { step: "02", title: "Analyse NLP", desc: "Extraction et comprehension semantique", progress: 87 },
                    { step: "03", title: "Generation", desc: "Creation de resumes et contenus", progress: 64 },
                    { step: "04", title: "Distribution", desc: "Publication et envoi aux equipes", progress: 42 },
                  ].map((item, i) => (
                    <motion.div
                      key={item.step}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.15 }}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-[#FFDB58] font-bold text-sm">{item.step}</span>
                        <div>
                          <p className="text-[#FAF3E0] text-sm font-medium">{item.title}</p>
                          <p className="text-[#FAF3E0]/40 text-xs">{item.desc}</p>
                        </div>
                        <span className="ml-auto text-[#FAF3E0]/50 text-xs font-medium">{item.progress}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-[#FAF3E0]/10 overflow-hidden">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-[#8B0000] to-[#FFDB58]"
                          initial={{ width: 0 }}
                          animate={{ width: `${item.progress}%` }}
                          transition={{ duration: 1, delay: 0.3 + i * 0.15 }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
