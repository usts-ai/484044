export const navLinks = [
  { label: "Accueil", href: "#accueil" },
  { label: "Catalogue", href: "#catalogue" },
  { label: "Commande vocale", href: "#voix" },
  { label: "Factures", href: "#factures" },
  { label: "Tarifs B2B", href: "#tarifs" },
];

export const products = [
  {
    id: 1,
    name: "Farine T65 Bio",
    category: "Farines",
    price: "42,90 €",
    unit: "sac 25 kg",
    badge: "Best-seller",
    image:
      "https://images.unsplash.com/photo-1598373182133-52452f7691ef?w=600&q=80",
  },
  {
    id: 2,
    name: "Levure boulangère fraîche",
    category: "Levures",
    price: "18,50 €",
    unit: "carton 20 kg",
    badge: "Pro",
    image:
      "https://images.unsplash.com/photo-1509440155596-9bf12d50145c?w=600&q=80",
  },
  {
    id: 3,
    name: "Beurre AOP Charentes",
    category: "Matières grasses",
    price: "89,00 €",
    unit: "colis 10 kg",
    badge: "Premium",
    image:
      "https://images.unsplash.com/photo-1589985270734-77b0db4c4d0d?w=600&q=80",
  },
  {
    id: 4,
    name: "Chocolat couverture 70%",
    category: "Pâtisserie",
    price: "124,00 €",
    unit: "seau 5 kg",
    badge: "Nouveau",
    image:
      "https://images.unsplash.com/photo-1511381939411-440fecd7381d?w=600&q=80",
  },
];

export const voiceSamples = [
  "Commande 40 sacs de farine T65 pour livraison mardi",
  "Ajoute 3 cartons de levure et 2 beurres AOP",
  "Répète ma dernière commande du 12 mai",
];

export const invoiceStats = [
  { label: "Économies détectées", value: "12,4 %", trend: "+2,1 %" },
  { label: "Factures analysées", value: "847", trend: "ce mois" },
  { label: "Fournisseurs comparés", value: "23", trend: "actifs" },
];

export const workflowSteps = [
  {
    step: "01",
    title: "Vérification SIRET",
    desc: "Accès réservé aux boulangers professionnels via API Sirene.",
  },
  {
    step: "02",
    title: "Catalogue & commande vocale",
    desc: "Parcourez le catalogue et commandez à la voix avec l'IA ElevenLabs.",
  },
  {
    step: "03",
    title: "Analyse des factures",
    desc: "Uploadez vos factures pour comparer les coûts automatiquement.",
  },
];

export const stats = [
  { value: "2 400+", label: "Artisans connectés" },
  { value: "98 %", label: "Satisfaction pro" },
  { value: "3 min", label: "Commande moyenne" },
  { value: "24/7", label: "Support vocal IA" },
];
