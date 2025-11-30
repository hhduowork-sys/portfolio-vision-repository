import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { useState, useEffect } from "react";
import { api, Project } from "@/lib/api";
import PortfolioProjectSection from "@/components/PortfolioProjectSection";

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await api.getProjects();
        setProjects(data);
      } catch (error) {
        console.error('Failed to fetch projects:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const handleHostingSelect = (hosting: string) => {
    console.log(`Selected hosting: ${hosting}`);
  };

  return (
    <div>
      {/* Featured Project Section */}
      <PortfolioProjectSection onHostingSelect={handleHostingSelect} />

      {/* All Projects Section */}
      <div className="min-h-screen pt-24 pb-16 px-4 bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="container mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
              Our <span className="text-gradient">Recent Projects</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore more recent projects and see what we can create for you
            </p>
          </motion.div>

        {/* Projects Grid */}
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500"></div>
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <p>No projects yet. Check back soon!</p>
          </div>
        ) : (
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
                    {project.images?.[0] && (
                      <img src={project.images[0]} alt={project.title} className="w-full h-full object-cover" />
                    )}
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
                      {project.tech_stack?.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-full bg-secondary text-foreground text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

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
                    {projects.find((p) => p.id === selectedProject)?.images?.[0] && (
                      <img src={projects.find((p) => p.id === selectedProject)?.images?.[0]} alt="project" className="aspect-video rounded-xl mb-6 w-full object-cover" />
                    )}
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
                          ?.tech_stack?.map((tech) => (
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
    </div>
  );
};

export default Portfolio;
