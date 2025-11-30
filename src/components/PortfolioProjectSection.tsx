import { ExternalLink, Github, Code2, Database, Server, Cloud } from "lucide-react";

interface ProjectSectionProps {
  title?: string;
  description?: string;
  features?: string[];
  techStack?: {
    frontend?: string[];
    backend?: string[];
    database?: string[];
    hosting?: string[];
    imageManagement?: string[];
    performance?: string[];
  };
  responsibilities?: string[];
  liveLink?: string;
  githubLink?: string;
  onHostingSelect?: ((hosting: string) => void) | undefined;
}

const PortfolioProjectSection = ({
  title = "Professional Service Website – Complete Digital Solution",
  description = "A fully responsive, conversion-optimized service website designed for small-to-medium businesses. Built with modern web technologies, it features service showcases, automated booking system, and integrated contact management for lead generation.",
  features = [
    "Fully responsive design (mobile, tablet, desktop)",
    "Service showcase pages with detailed descriptions",
    "Integrated booking/contact form with email notifications",
    "SEO-optimized pages (meta tags, structured data, sitemap)",
    "Fast page load times (Core Web Vitals optimized)",
    "Admin dashboard for content management",
    "Integration with CMS or backend API",
    "Optimized images and lazy loading",
    "SSL security & GDPR compliance",
  ],
  techStack = {
    frontend: ["HTML", "CSS", "JavaScript", "React"],
    backend: ["Node.js", "Express.js"],
    database: ["Supabase", "PostgreSQL"],
    hosting: ["Replit", "Digital Ocean", "Custom VPS"],
    imageManagement: ["Cloudinary"],
    performance: ["Vite bundler", "Code splitting", "Lazy loading"],
  },
  responsibilities = [
    "Designed and developed fully responsive UI/UX",
    "Built reusable React components with TypeScript",
    "Implemented backend API for service data and bookings",
    "Set up database schema and CRUD operations",
    "Integrated third-party services (forms, hosting, CDN)",
    "Optimized performance and Core Web Vitals",
    "Implemented SEO best practices",
    "Deployed and maintained production environment",
  ],
  liveLink = "#",
  githubLink = "Private",
}: ProjectSectionProps) => {
  const hostingOptions = techStack.hosting || [];

  return (
    <div className="min-h-screen pt-16 pb-16 px-4 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-6xl mx-auto">
        {/* Project Header */}
        <div className="mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            {title}
          </h1>
          <p className="text-xl text-gray-300 leading-relaxed max-w-3xl">
            {description}
          </p>
        </div>

        {/* Key Features */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <Code2 size={24} className="text-blue-400" />
            Key Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-3">
                <span className="text-green-400 font-bold mt-1">✓</span>
                <span className="text-gray-200">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Frontend */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Code2 size={20} className="text-purple-400" />
              Frontend
            </h3>
            <div className="flex flex-wrap gap-2">
              {techStack.frontend?.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-2 bg-purple-500/20 text-purple-300 rounded-lg text-sm font-medium border border-purple-500/30"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Backend */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Server size={20} className="text-blue-400" />
              Backend
            </h3>
            <div className="flex flex-wrap gap-2">
              {techStack.backend?.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-2 bg-blue-500/20 text-blue-300 rounded-lg text-sm font-medium border border-blue-500/30"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Database */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Database size={20} className="text-green-400" />
              Database
            </h3>
            <div className="flex flex-wrap gap-2">
              {techStack.database?.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-2 bg-green-500/20 text-green-300 rounded-lg text-sm font-medium border border-green-500/30"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Hosting & Deployment */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Cloud size={20} className="text-orange-400" />
              Hosting & Deployment
            </h3>
            <div className="space-y-3">
              {hostingOptions.map((hosting, idx) => (
                <button
                  key={idx}
                  onClick={() => onHostingSelect?.(hosting)}
                  className="w-full px-3 py-2 bg-orange-500/20 text-orange-300 rounded-lg text-sm font-medium border border-orange-500/30 hover:bg-orange-500/30 transition-all text-left"
                >
                  {hosting}
                </button>
              ))}
            </div>
          </div>

          {/* Image Management */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
            <h3 className="text-lg font-bold text-white mb-4">Image Management</h3>
            <div className="flex flex-wrap gap-2">
              {techStack.imageManagement?.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-2 bg-pink-500/20 text-pink-300 rounded-lg text-sm font-medium border border-pink-500/30"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Performance */}
          <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
            <h3 className="text-lg font-bold text-white mb-4">Performance</h3>
            <div className="flex flex-wrap gap-2">
              {techStack.performance?.map((tech, idx) => (
                <span
                  key={idx}
                  className="px-3 py-2 bg-cyan-500/20 text-cyan-300 rounded-lg text-sm font-medium border border-cyan-500/30"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Responsibilities */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">My Responsibilities</h2>
          <ul className="space-y-3">
            {responsibilities.map((responsibility, index) => (
              <li key={index} className="flex items-start gap-3 text-gray-200">
                <span className="text-blue-400 font-bold mt-1">→</span>
                <span>{responsibility}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Links Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <a
            href={liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-semibold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-all"
          >
            <ExternalLink size={20} />
            View Live Project
          </a>
          <div className="bg-slate-700 text-gray-300 font-semibold py-3 px-6 rounded-lg flex items-center justify-center gap-2">
            <Github size={20} />
            {githubLink}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortfolioProjectSection;
