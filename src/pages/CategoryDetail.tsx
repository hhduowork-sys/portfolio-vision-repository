import { motion } from "framer-motion";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, CheckCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { api, Category } from "@/lib/api";

const CategoryDetail = () => {
  const { category: categoryId } = useParams();
  const [categoryData, setCategoryData] = useState<Category | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCategory = async () => {
      if (!categoryId) return;
      try {
        const data = await api.getCategory(categoryId);
        setCategoryData(data);
      } catch (error) {
        console.error('Failed to fetch category:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCategory();
  }, [categoryId]);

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

        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
          </div>
        ) : !categoryData ? (
          <div className="text-center py-12 text-muted-foreground">
            <p>Category not found.</p>
          </div>
        ) : (
          <>
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-12"
            >
              <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
                {categoryData.name}
              </h1>
              <p className="text-xl text-muted-foreground">{categoryData.description}</p>
            </motion.div>

            {/* Category Image */}
            {categoryData.images?.[0] && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mb-12"
              >
                <img src={categoryData.images[0]} alt={categoryData.name} className="w-full h-80 object-cover rounded-2xl" />
              </motion.div>
            )}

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
                {categoryData.description}
              </p>
            </motion.section>

            {/* Features Section */}
            {categoryData.features && categoryData.features.length > 0 && (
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
            )}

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
          </>
        )}
      </div>
    </div>
  );
};

export default CategoryDetail;
