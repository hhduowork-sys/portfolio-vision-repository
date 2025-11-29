import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ShoppingCart, Briefcase, Wrench, FileText, Layout, Zap } from "lucide-react";

const ServiceCategories = () => {
  const categories = [
    {
      id: "ecommerce",
      icon: ShoppingCart,
      title: "E-Commerce Website",
      description: "Full-featured online stores with secure payment processing and inventory management",
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: "business",
      icon: Briefcase,
      title: "Business Website",
      description: "Professional corporate websites that establish credibility and showcase your services",
      color: "from-purple-500 to-pink-500",
    },
    {
      id: "service",
      icon: Wrench,
      title: "Service Website",
      description: "Websites designed to highlight your services and generate quality leads",
      color: "from-green-500 to-emerald-500",
    },
    {
      id: "brochure",
      icon: FileText,
      title: "Brochure Website",
      description: "Simple, elegant websites perfect for presenting company information",
      color: "from-orange-500 to-red-500",
    },
    {
      id: "portfolio",
      icon: Layout,
      title: "Portfolio Website",
      description: "Showcase your creative work with stunning portfolio galleries",
      color: "from-indigo-500 to-blue-500",
    },
    {
      id: "landing",
      icon: Zap,
      title: "Landing Page",
      description: "High-converting single pages optimized for marketing campaigns",
      color: "from-yellow-500 to-orange-500",
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
            Website <span className="text-gradient">Categories</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Choose the perfect type of website for your business needs
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            >
              <Link
                to={`/services/category/${category.id}`}
                className="block bg-card border border-border rounded-2xl p-8 hover:border-primary transition-all hover:glow-effect group h-full"
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-6 group-hover:glow-effect transition-all`}>
                  <category.icon size={32} className="text-white" />
                </div>
                <h3 className="text-2xl font-heading font-semibold mb-3 group-hover:text-primary transition-colors">
                  {category.title}
                </h3>
                <p className="text-muted-foreground">{category.description}</p>
                <div className="mt-6 text-primary font-semibold flex items-center gap-2">
                  Learn More
                  <span className="group-hover:translate-x-2 transition-transform">→</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceCategories;
