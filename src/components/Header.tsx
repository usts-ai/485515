import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const menuItems = [
  {
    label: "Fonctionnalites",
    links: ["Recherche et veille", "Resumes automatiques", "Generation de contenu", "Analyse NLP"],
  },
  {
    label: "Ressources",
    links: ["Documentation", "Tutoriels", "API", "Changelog"],
  },
];

interface HeaderProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

export default function Header({ activeSection, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const sections = [
    { id: "overview", label: "Tableau de bord" },
    { id: "veille", label: "Veille" },
    { id: "contenus", label: "Contenus" },
    { id: "activite", label: "Activite" },
  ];

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl mt-3 sm:mt-4">
        <div className="flex items-center justify-between rounded-2xl border border-[#FAF3E0]/10 bg-[#1C1C1C]/80 backdrop-blur-xl px-4 sm:px-6 py-3 shadow-2xl shadow-black/40">
          <motion.div
            className="flex items-center gap-3 cursor-pointer"
            whileHover={{ scale: 1.02 }}
            onClick={() => onNavigate("overview")}
          >
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#8B0000] to-[#FFDB58] flex items-center justify-center">
              <span className="text-[#FAF3E0] font-bold text-sm sm:text-base">IA</span>
              <motion.div
                className="absolute inset-0 rounded-xl border border-[#FFDB58]/40"
                animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              />
            </div>
            <div className="hidden sm:block">
              <p className="text-[#FAF3E0] font-semibold text-sm leading-tight">MediaAgent</p>
              <p className="text-[#FAF3E0]/50 text-xs">Agent IA pour medias</p>
            </div>
          </motion.div>

          <nav className="hidden lg:flex items-center gap-1">
            {sections.map((s) => (
              <motion.button
                key={s.id}
                onClick={() => onNavigate(s.id)}
                className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeSection === s.id ? "text-[#FFDB58]" : "text-[#FAF3E0]/70 hover:text-[#FAF3E0]"
                }`}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
              >
                {s.label}
                {activeSection === s.id && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute bottom-0 left-2 right-2 h-0.5 bg-[#FFDB58] rounded-full"
                  />
                )}
              </motion.button>
            ))}

            {menuItems.map((menu) => (
              <div
                key={menu.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(menu.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <motion.button
                  className="px-4 py-2 rounded-lg text-sm font-medium text-[#FAF3E0]/70 hover:text-[#FAF3E0] flex items-center gap-1"
                  whileHover={{ y: -1 }}
                >
                  {menu.label}
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </motion.button>
                <AnimatePresence>
                  {openDropdown === menu.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-1 w-56 rounded-xl border border-[#FAF3E0]/10 bg-[#1C1C1C]/95 backdrop-blur-xl p-2 shadow-xl"
                    >
                      {menu.links.map((link) => (
                        <motion.a
                          key={link}
                          href="#"
                          className="block px-3 py-2.5 rounded-lg text-sm text-[#FAF3E0]/70 hover:text-[#FFDB58] hover:bg-[#8B0000]/20 transition-colors"
                          whileHover={{ x: 4 }}
                        >
                          {link}
                        </motion.a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <motion.button
              className="hidden sm:block px-4 py-2 rounded-xl text-sm font-medium text-[#FAF3E0]/70 hover:text-[#FAF3E0] border border-[#FAF3E0]/10 hover:border-[#FAF3E0]/30 transition-colors"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Connexion
            </motion.button>
            <motion.button
              className="px-3 sm:px-5 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#8B0000] to-[#8B0000]/80 text-[#FAF3E0] shadow-lg shadow-[#8B0000]/30"
              whileHover={{ scale: 1.05, boxShadow: "0 8px 30px rgba(139,0,0,0.5)" }}
              whileTap={{ scale: 0.97 }}
            >
              Demarrer
            </motion.button>
            <button
              className="lg:hidden p-2 rounded-lg text-[#FAF3E0]/70 hover:text-[#FAF3E0]"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden mt-2 rounded-2xl border border-[#FAF3E0]/10 bg-[#1C1C1C]/95 backdrop-blur-xl overflow-hidden"
            >
              <div className="p-4 space-y-1">
                {sections.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => { onNavigate(s.id); setMobileOpen(false); }}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      activeSection === s.id
                        ? "bg-[#8B0000]/30 text-[#FFDB58]"
                        : "text-[#FAF3E0]/70 hover:bg-[#FAF3E0]/5"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
