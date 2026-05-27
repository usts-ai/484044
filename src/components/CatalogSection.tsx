import { motion } from "framer-motion";
import { products } from "../data/mockData";

const filters = ["Tous", "Farines", "Levures", "Matières grasses", "Pâtisserie"];

export default function CatalogSection() {
  return (
    <section id="catalogue" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <span className="text-[#E60023] text-sm font-semibold uppercase tracking-widest">Catalogue pro</span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-black">
              Ingrédients sélectionnés pour artisans
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map((f, i) => (
              <button
                key={f}
                type="button"
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  i === 0
                    ? "bg-black text-white"
                    : "bg-black/5 text-black/70 hover:bg-[#E60023] hover:text-white"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group rounded-2xl overflow-hidden bg-[#F5F5F5] border border-black/5 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold bg-[#E60023] text-white rounded-full">
                  {product.badge}
                </span>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <button
                    type="button"
                    className="w-full py-2 bg-white text-black text-sm font-semibold rounded-full hover:bg-[#FF6F00] hover:text-white transition-colors"
                  >
                    Ajouter au panier
                  </button>
                </div>
              </div>
              <div className="p-4">
                <span className="text-xs text-[#FF6F00] font-medium">{product.category}</span>
                <h3 className="font-bold text-black mt-1">{product.name}</h3>
                <div className="flex items-baseline justify-between mt-2">
                  <span className="text-lg font-bold text-[#E60023]">{product.price}</span>
                  <span className="text-xs text-black/50">{product.unit}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
