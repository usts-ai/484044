import { motion } from "framer-motion";
import { invoiceStats } from "../data/mockData";

const CHART_BARS = [65, 82, 45, 90, 72, 88, 55, 78, 92, 68, 85, 74];

export default function InvoiceSection() {
  return (
    <section id="factures" className="py-20 md:py-28 bg-gradient-to-br from-[#FFC0CB]/20 via-white to-[#4CAF50]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#4CAF50] text-sm font-semibold uppercase tracking-widest">Comparateur IA</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-black">
              Analysez vos factures en un clic
            </h2>
            <p className="mt-4 text-black/60 leading-relaxed">
              Photographiez vos factures fournisseurs. Claude API extrait les données et compare automatiquement vos prix pour maximiser vos marges.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {invoiceStats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.03 }}
                  className="p-4 rounded-2xl bg-white shadow-md border border-black/5"
                >
                  <div className="text-2xl font-bold text-[#E60023]">{stat.value}</div>
                  <div className="text-xs text-black/50 mt-1">{stat.label}</div>
                  <div className="text-xs text-[#4CAF50] font-medium mt-1">{stat.trend}</div>
                </motion.div>
              ))}
            </div>

            <motion.div
              whileHover={{ scale: 1.02 }}
              className="mt-8 border-2 border-dashed border-[#E60023]/40 rounded-2xl p-8 text-center bg-white/50 cursor-pointer hover:border-[#E60023] transition-colors"
            >
              <svg className="w-10 h-10 mx-auto text-[#E60023] mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="font-semibold text-black">Glissez vos factures ici</p>
              <p className="text-sm text-black/50 mt-1">JPG, PNG ou PDF — analyse instantanée</p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-6 sm:p-8 rounded-3xl bg-black text-white shadow-2xl"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold">Évolution des coûts</h3>
              <span className="text-xs px-3 py-1 rounded-full bg-[#4CAF50]/20 text-[#4CAF50]">-12,4 % vs N-1</span>
            </div>

            <div className="flex items-end justify-between gap-1 sm:gap-2 h-40 sm:h-48">
              {CHART_BARS.map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.5, ease: "easeOut" }}
                  whileHover={{ scaleY: 1.1 }}
                  className="flex-1 rounded-t-md bg-gradient-to-t from-[#E60023] to-[#FF6F00] origin-bottom cursor-pointer"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>

            <div className="flex justify-between mt-4 text-xs text-white/40">
              {["Jan", "Fév", "Mar", "Avr", "Mai", "Jun", "Jul", "Aoû", "Sep", "Oct", "Nov", "Déc"].map((m) => (
                <span key={m} className="hidden sm:inline">{m}</span>
              ))}
              <span className="sm:hidden">2026</span>
            </div>

            <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#4CAF50]/20 flex items-center justify-center text-[#4CAF50] text-lg font-bold">✓</div>
                <div>
                  <p className="text-sm font-medium">Économie détectée sur farine T65</p>
                  <p className="text-xs text-white/50">Fournisseur B : -3,20 €/sac vs actuel</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
