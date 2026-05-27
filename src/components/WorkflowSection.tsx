import { motion } from "framer-motion";
import { workflowSteps } from "../data/mockData";

const WORKFLOW_IMG =
  "https://images.unsplash.com/photo-1608198093002-16ca3943dca0?w=1200&q=80";

export default function WorkflowSection() {
  return (
    <section id="tarifs" className="py-20 md:py-28 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-[#FF6F00] text-sm font-semibold uppercase tracking-widest">Parcours pro</span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">
            De l&apos;inscription à la commande en 3 étapes
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            {workflowSteps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ x: 8 }}
                className="flex gap-5 p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#E60023]/50 transition-colors group"
              >
                <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-b from-[#E60023] to-[#FF6F00]">
                  {step.step}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-[#FF6F00] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-sm text-white/60 mt-1 leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden aspect-[4/3] lg:aspect-auto lg:h-[420px]"
          >
            <img
              src={WORKFLOW_IMG}
              alt="Ingrédients de boulangerie"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20"
            >
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-[#4CAF50] animate-pulse" />
                <p className="text-white text-sm font-medium">
                  Automatisations Make · Shopify · Stripe connectés
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <button
            type="button"
            className="px-10 py-4 bg-gradient-to-r from-[#E60023] to-[#FF6F00] text-white font-bold rounded-full hover:shadow-2xl hover:shadow-[#E60023]/40 hover:scale-105 transition-all duration-300"
          >
            Rejoindre Marius&Co — Accès pro gratuit 30 jours
          </button>
          <p className="mt-4 text-xs text-white/40">Vérification SIRET requise · Sans engagement</p>
        </motion.div>
      </div>
    </section>
  );
}
