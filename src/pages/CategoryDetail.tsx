import { motion } from "framer-motion";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, CheckCircle } from "lucide-react";

const CategoryDetail = () => {
  const { category } = useParams();

  // This will be replaced with actual API data
  const categoryData = {
    title: `${category?.charAt(0).toUpperCase()}${category?.slice(1)} Website`,
    definition: `A comprehensive ${category} website solution designed to meet your specific business needs.`,
    features: [
      "Custom Design",
      "Responsive Layout",
      "SEO Optimized",
      "Fast Performance",
      "Secure & Reliable",
      "Easy to Manage",
      "Mobile Friendly",
      "Analytics Integration",
    ],
    templates: [
      { name: "Template 1", image: "/placeholder.svg" },
      { name: "Template 2", image: "/placeholder.svg" },
      { name: "Template 3", image: "/placeholder.svg" },
    ],
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-5xl">
        {/* Back Button */}
        <Link
          to="/services/categories"
          className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors mb-8"
        >
          <ArrowLeft size={20} />
          Back to Categories
        </Link>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
            {categoryData.title}
          </h1>
          <p className="text-xl text-muted-foreground">{categoryData.definition}</p>
        </motion.div>

        {/* Definition Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12 bg-card border border-border rounded-2xl p-8"
        >
          <h2 className="text-3xl font-heading font-bold mb-4">What It Is</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            This type of website is specifically designed to help businesses like yours establish a strong online presence. 
            It combines beautiful design with powerful functionality to deliver results that matter.
          </p>
        </motion.section>

        {/* Features Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-heading font-bold mb-8">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {categoryData.features.map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="flex items-center gap-3 bg-secondary/50 rounded-xl p-4"
              >
                <CheckCircle className="text-primary flex-shrink-0" size={24} />
                <span className="text-foreground font-semibold">{feature}</span>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Template Previews */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-heading font-bold mb-8">Template Examples</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categoryData.templates.map((template, index) => (
              <motion.div
                key={template.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card border border-border rounded-xl overflow-hidden hover:border-primary transition-all hover:glow-effect group"
              >
                <div className="aspect-video bg-gradient-accent"></div>
                <div className="p-4">
                  <h3 className="font-heading font-semibold text-lg">{template.name}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-accent rounded-2xl p-8 md:p-12 text-center glow-effect"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-white/90 mb-6 max-w-2xl mx-auto">
            Let's discuss your project and create the perfect website for your business
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-4 rounded-full bg-white text-primary font-semibold text-lg hover:bg-white/90 transition-all"
          >
            Contact Us Today
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default CategoryDetail;
