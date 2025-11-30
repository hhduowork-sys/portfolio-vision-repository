import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Code, Palette, Rocket, CheckCircle, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Logo3D from "@/components/Logo3D";
import ParticleBackground from "@/components/ParticleBackground";
import heroBg from "@/assets/hero-bg.jpeg";
import { api, Testimonial } from "@/lib/api";

const Home = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [isLoadingTestimonials, setIsLoadingTestimonials] = useState(true);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const data = await api.getTestimonials();
        setTestimonials(data);
      } catch (error) {
        console.error('Failed to fetch testimonials:', error);
      } finally {
        setIsLoadingTestimonials(false);
      }
    };
    fetchTestimonials();
  }, []);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const scale = useTransform(scrollY, [0, 500], [1, 1.2]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0.3]);

  const services = [
    {
      icon: Code,
      title: "Website Development",
      description: "Custom-built websites with modern technologies",
    },
    {
      icon: Palette,
      title: "Website Design",
      description: "Beautiful, user-friendly designs that convert",
    },
    {
      icon: Rocket,
      title: "Fast & Optimized",
      description: "Lightning-fast performance guaranteed",
    },
  ];

  const features = [
    "Responsive Design",
    "SEO Optimized",
    "Modern UI/UX",
    "Fast Loading",
    "Secure & Reliable",
    "24/7 Support",
  ];

  return (
    <div className="relative min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
        {/* 3D Animated Background */}
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y, scale }}
        >
          <motion.div
            className="absolute inset-0"
            style={{ opacity }}
          >
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ 
                backgroundImage: `url(${heroBg})`,
                filter: 'brightness(0.7)',
              }}
            />
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background" />
          </motion.div>
        </motion.div>
        
        {/* Particle overlay for hero only */}
        <div className="absolute inset-0 z-[1] opacity-30">
          <ParticleBackground />
        </div>
        <div className="container mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Logo3D />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-heading font-bold mt-8 mb-6"
          >
            We Build Modern, Fast
            <br />
            <span className="text-gradient">& Powerful Websites</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto"
          >
            Your business deserves a digital presence that stands out.
            Let us craft the perfect website for you.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              to="/portfolio"
              className="px-8 py-4 rounded-full bg-gradient-accent text-white font-semibold text-lg hover:glow-effect transition-all flex items-center gap-2 group"
            >
              View Our Work
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/contact"
              className="px-8 py-4 rounded-full border-2 border-primary text-primary font-semibold text-lg hover:bg-primary hover:text-white transition-all"
            >
              Get a Quote
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="relative z-10 py-20 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              What We <span className="text-gradient">Offer</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Comprehensive web solutions tailored to your needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="bg-card border border-border rounded-2xl p-8 hover:border-primary transition-all hover:glow-effect group"
              >
                <div className="w-16 h-16 rounded-xl bg-gradient-accent flex items-center justify-center mb-6 group-hover:glow-effect transition-all">
                  <service.icon size={32} className="text-white" />
                </div>
                <h3 className="text-2xl font-heading font-semibold mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative z-10 py-20 px-4 bg-card/50">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
              Why Choose <span className="text-gradient">Devaura Tech</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-center space-x-3 bg-secondary/50 rounded-xl p-4 hover:bg-secondary transition-all"
              >
                <CheckCircle className="text-primary flex-shrink-0" size={24} />
                <span className="text-foreground font-semibold">{feature}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      {!isLoadingTestimonials && testimonials.length > 0 && (
        <section className="relative z-10 py-20 px-4 bg-card/50">
          <div className="container mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-4">
                What Our <span className="text-gradient">Clients Say</span>
              </h2>
              <p className="text-xl text-muted-foreground">
                Real feedback from businesses we've helped grow
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.slice(0, 3).map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className="bg-card border border-border rounded-2xl p-8 hover:border-primary transition-all hover:glow-effect"
                >
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={18} className="text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>
                  <p className="text-muted-foreground italic mb-6">"{testimonial.review}"</p>
                  <div className="flex items-center gap-4">
                    {testimonial.image ? (
                      <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-gradient-accent flex items-center justify-center text-white font-bold">
                        {testimonial.name.charAt(0)}
                      </div>
                    )}
                    <div>
                      <p className="font-semibold text-foreground">{testimonial.name}</p>
                      {(testimonial.role || testimonial.company) && (
                        <p className="text-sm text-muted-foreground">
                          {testimonial.role}{testimonial.role && testimonial.company && ' at '}{testimonial.company}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-accent rounded-3xl p-12 md:p-16 text-center glow-effect"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Let's discuss your project and bring your vision to life with a stunning website.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-primary font-semibold text-lg hover:bg-white/90 transition-all"
            >
              Contact Us Today
              <ArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
