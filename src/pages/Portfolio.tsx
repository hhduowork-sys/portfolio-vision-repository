import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { useState } from "react";

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState<number | null>(null);

  // This will be replaced with actual API data from GET /api/projects
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "Modern online store with advanced features",
      image: "/placeholder.svg",
      tags: ["React", "TypeScript", "Stripe"],
      tech: ["React", "Node.js", "PostgreSQL"],
      link: "#",
    },
    {
      id: 2,
      title: "Corporate Website",
      description: "Professional business website with CMS",
      image: "/placeholder.svg",
      tags: ["Next.js", "CMS", "SEO"],
      tech: ["Next.js", "Sanity", "Vercel"],
      link: "#",
    },
    {
      id: 3,
      title: "Portfolio Showcase",
      description: "Creative portfolio for a designer",
      image: "/placeholder.svg",
      tags: ["React", "Framer Motion", "3D"],
      tech: ["React", "Three.js", "GSAP"],
      link: "#",
    },
    {
      id: 4,
      title: "SaaS Landing Page",
      description: "High-converting landing page",
      image: "/placeholder.svg",
      tags: ["React", "Tailwind", "Analytics"],
      tech: ["React", "Tailwind CSS", "Google Analytics"],
      link: "#",
    },
    {
      id: 5,
      title: "Restaurant Website",
      description: "Beautiful website with online ordering",
      image: "/placeholder.svg",
      tags: ["React", "Payment", "Delivery"],
      tech: ["React", "Stripe", "Maps API"],
      link: "#",
    },
    {
      id: 6,
      title: "Real Estate Platform",
      description: "Property listing and search platform",
      image: "/placeholder.svg",
      tags: ["Next.js", "Database", "Search"],
      tech: ["Next.js", "PostgreSQL", "Algolia"],
      link: "#",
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
            Our <span className="text-gradient">Portfolio</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our recent projects and see what we can create for you
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group cursor-pointer"
              onClick={() => setSelectedProject(project.id)}
            >
              <div className="bg-card border border-border rounded-2xl overflow-hidden hover:border-primary transition-all hover:glow-effect">
                <div className="aspect-video bg-gradient-accent relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <ExternalLink className="text-white" size={32} />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-heading font-semibold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-secondary text-foreground text-sm font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Project Modal */}
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-card border border-border rounded-2xl max-w-4xl w-full p-8"
              onClick={(e) => e.stopPropagation()}
            >
              {projects.find((p) => p.id === selectedProject) && (
                <>
                  <div className="aspect-video bg-gradient-accent rounded-xl mb-6"></div>
                  <h2 className="text-3xl font-heading font-bold mb-4">
                    {projects.find((p) => p.id === selectedProject)?.title}
                  </h2>
                  <p className="text-lg text-muted-foreground mb-6">
                    {projects.find((p) => p.id === selectedProject)?.description}
                  </p>
                  <div className="mb-6">
                    <h3 className="font-heading font-semibold mb-3">Technologies Used:</h3>
                    <div className="flex flex-wrap gap-2">
                      {projects
                        .find((p) => p.id === selectedProject)
                        ?.tech.map((tech) => (
                          <span
                            key={tech}
                            className="px-4 py-2 rounded-full bg-secondary text-foreground font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-6 py-3 rounded-full bg-primary text-white font-semibold hover:bg-primary/90 transition-all"
                  >
                    Close
                  </button>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Portfolio;
