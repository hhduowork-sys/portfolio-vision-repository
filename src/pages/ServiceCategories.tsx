import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api, Category } from "@/lib/api";

const ServiceCategories = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [imageLoading, setImageLoading] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await api.getCategories();
        setCategories(data);
      } catch (error) {
        console.error('Failed to fetch categories:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCategories();
  }, []);

  // Optimize Cloudinary image URLs for better quality and performance
  const optimizeImageUrl = (url: string) => {
    if (!url) return url;
    if (url.includes('cloudinary.com')) {
      // Add Cloudinary transformation parameters
      return url.replace('/upload/', '/upload/w_600,h_300,c_fill,q_auto:best,f_auto/');
    }
    return url;
  };

  const handleImageLoad = (categoryId: string) => {
    setImageLoading(prev => ({
      ...prev,
      [categoryId]: false
    }));
  };

  const colors = [
    "from-blue-500 to-cyan-500",
    "from-purple-500 to-pink-500",
    "from-green-500 to-emerald-500",
    "from-orange-500 to-red-500",
    "from-indigo-500 to-blue-500",
    "from-yellow-500 to-orange-500",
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
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
          </div>
        ) : categories.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <p>No categories available yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group h-full"
              >
                <Link to={`/services/category/${category.id}`} className="block h-full">
                  <div className={`bg-gradient-to-br ${colors[index % colors.length]} p-0 rounded-2xl h-full flex flex-col justify-between text-white hover:glow-effect transition-all transform hover:scale-105 group-hover:shadow-2xl cursor-pointer overflow-hidden`}>
                    {/* Image Section */}
                    <div className="relative">
                      {category.images?.[0] && (
                        <>
                          {imageLoading[category.id] !== false && (
                            <div className="w-full h-48 bg-black/20 flex items-center justify-center">
                              <div className="animate-pulse text-white/50">Loading...</div>
                            </div>
                          )}
                          <img 
                            src={optimizeImageUrl(category.images[0])} 
                            alt={category.name} 
                            className={`w-full h-48 object-cover transition-all duration-500 ${
                              imageLoading[category.id] !== false ? 'opacity-0' : 'opacity-100'
                            }`}
                            onLoad={() => handleImageLoad(category.id)}
                            loading="lazy"
                          />
                        </>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    </div>
                    {/* Content Section */}
                    <div className="p-6 flex flex-col justify-between flex-1">
                      <div>
                        <h3 className="text-2xl font-heading font-bold mb-2">{category.name}</h3>
                        <p className="text-white/90 text-sm">{category.description}</p>
                      </div>
                      {category.features && category.features.length > 0 && (
                        <div className="mt-4 text-white/80 text-xs">
                          <p className="font-semibold mb-2">Features:</p>
                          <ul className="space-y-1">
                            {category.features.slice(0, 3).map((feature, i) => (
                              <li key={i}>✓ {feature}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      <div className="flex items-center gap-2 text-white/80 group-hover:text-white transition-colors mt-4">
                        <span>Learn More</span>
                        <span>→</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ServiceCategories;
