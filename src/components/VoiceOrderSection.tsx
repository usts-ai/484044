import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { voiceSamples } from "../data/mockData";

export default function VoiceOrderSection() {
  const [active, setActive] = useState(0);
  const [listening, setListening] = useState(false);

  return (
    <section id="voix" className="py-20 md:py-28 bg-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#E60023] rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#FF6F00] rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#FF6F00] text-sm font-semibold uppercase tracking-widest">IA Vocale</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white leading-tight">
              Commandez sans quitter votre fournil
            </h2>
            <p className="mt-4 text-white/60 leading-relaxed">
              Dites simplement ce dont vous avez besoin. Notre assistant vocal comprend le jargon boulanger et prépare votre panier Shopify en temps réel.
            </p>

            <div className="mt-8 space-y-3">
              {voiceSamples.map((sample, i) => (
                <motion.button
                  key={sample}
                  type="button"
                  onClick={() => setActive(i)}
                  whileHover={{ x: 6 }}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm transition-all border ${
                    active === i
                      ? "bg-[#E60023]/20 border-[#E60023] text-white"
                      : "bg-white/5 border-white/10 text-white/70 hover:border-white/30"
                  }`}
                >
                  &ldquo;{sample}&rdquo;
                </motion.button>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <div className="relative w-full max-w-sm">
              <div className="absolute inset-0 flex items-center justify-center">
                {[0, 1, 2].map((ring) => (
                  <motion.div
                    key={ring}
                    animate={listening ? { scale: [1, 1.4 + ring * 0.2], opacity: [0.4, 0] } : { scale: 1, opacity: 0.15 }}
                    transition={{ repeat: listening ? Infinity : 0, duration: 1.5, delay: ring * 0.3 }}
                    className="absolute w-48 h-48 sm:w-56 sm:h-56 rounded-full border-2 border-[#E60023]"
                  />
                ))}
              </div>

              <motion.button
                type="button"
                onClick={() => setListening(!listening)}
                whileTap={{ scale: 0.95 }}
                className={`relative z-10 mx-auto flex flex-col items-center justify-center w-48 h-48 sm:w-56 sm:h-56 rounded-full shadow-2xl transition-all duration-500 ${
                  listening
                    ? "bg-gradient-to-br from-[#E60023] to-[#FF6F00] shadow-[#E60023]/50"
                    : "bg-gradient-to-br from-[#333] to-black border border-white/20"
                }`}
              >
                <svg className={`w-12 h-12 text-white ${listening ? "animate-pulse" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
                <span className="mt-3 text-sm font-medium text-white">
                  {listening ? "Écoute en cours..." : "Appuyer pour parler"}
                </span>
              </motion.button>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mt-8 p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-2 h-2 rounded-full bg-[#4CAF50]" />
                    <span className="text-xs text-[#4CAF50] font-medium">GPT-4 · ElevenLabs</span>
                  </div>
                  <p className="text-white/90 text-sm">{voiceSamples[active]}</p>
                  <div className="mt-3 flex gap-1">
                    {Array.from({ length: 24 }).map((_, i) => (
                      <motion.div
                        key={i}
                        animate={listening ? { height: [4, 8 + (i % 5) * 4, 4] } : { height: 4 }}
                        transition={{ repeat: listening ? Infinity : 0, duration: 0.5, delay: i * 0.04 }}
                        className="w-1 bg-[#FF6F00] rounded-full"
                        style={{ height: 4 }}
                      />
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
