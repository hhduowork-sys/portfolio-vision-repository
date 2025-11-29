import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Code, 
  Palette, 
  Briefcase, 
  ShoppingCart, 
  FileText, 
  Layout, 
  Wrench, 
  TrendingUp,
  ArrowRight 
} from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Code,
      title: "Website Development",
      description: "Custom-built websites using the latest technologies and best practices",
      features: ["React & TypeScript", "Responsive Design", "Performance Optimized"],
    },
    {
      icon: Palette,
      title: "Website Design",
      description: "Beautiful, user-friendly designs that convert visitors into customers",
      features: ["Modern UI/UX", "Brand Identity", "Figma Prototypes"],
    },
    {
      icon: Briefcase,
      title: "Business Websites",
      description: "Professional websites that establish credibility and drive growth",
      features: ["Corporate Identity", "Lead Generation", "CMS Integration"],
    },
    {
      icon: ShoppingCart,
      title: "E-Commerce Stores",
      description: "Full-featured online stores with secure payment processing",
      features: ["Product Management", "Shopping Cart", "Payment Gateway"],
    },
    {
      icon: FileText,
      title: "Landing Pages",
      description: "High-converting landing pages optimized for your campaigns",
      features: ["A/B Testing Ready", "Fast Loading", "Lead Capture"],
    },
    {
      icon: Layout,
      title: "Portfolio Sites",
      description: "Showcase your work with stunning portfolio websites",
      features: ["Gallery Design", "Project Showcase", "Contact Forms"],
    },
    {
      icon: Wrench,
      title: "Website Redesign",
      description: "Modernize your existing website with a fresh new look",
      features: ["Modern Stack", "SEO Migration", "Performance Boost"],
    },
    {
      icon: TrendingUp,
      title: "SEO Setup",
      description: "Optimize your website for search engines and increase visibility",
      features: ["Keyword Research", "On-Page SEO", "Analytics Setup"],
    },
    {
      icon: Wrench,
      title: "Website Maintenance",
      description: "Keep your website running smoothly with ongoing support",
      features: ["Updates & Security", "Bug Fixes", "Performance Monitoring"],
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
            Our <span className="text-gradient">Services</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive web solutions designed to help your business succeed online
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-card border border-border rounded-2xl p-6 hover:border-primary transition-all hover:glow-effect group"
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-accent flex items-center justify-center mb-4 group-hover:glow-effect transition-all">
                <service.icon size={28} className="text-white" />
              </div>
              <h3 className="text-2xl font-heading font-semibold mb-3">{service.title}</h3>
              <p className="text-muted-foreground mb-4">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center text-sm text-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mr-2"></div>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Categories CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-accent rounded-3xl p-12 md:p-16 text-center glow-effect"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
            Explore Our Website Categories
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Find the perfect website type for your business needs
          </p>
          <Link
            to="/services/categories"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-primary font-semibold text-lg hover:bg-white/90 transition-all"
          >
            View Categories
            <ArrowRight />
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default Services;
