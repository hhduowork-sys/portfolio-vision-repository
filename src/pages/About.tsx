import { motion } from "framer-motion";
import { Target, Award, Users, Zap, Shield, TrendingUp, Code, Headphones, Lightbulb, Rocket } from "lucide-react";
import { useState, useEffect } from "react";
import { api, TeamMember } from "@/lib/api";

const About = () => {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [isLoadingTeam, setIsLoadingTeam] = useState(true);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const data = await api.getTeamMembers();
        setTeam(data);
      } catch (error) {
        console.error('Failed to fetch team members:', error);
      } finally {
        setIsLoadingTeam(false);
      }
    };
    fetchTeam();
  }, []);

  const reasons = [
    {
      icon: Zap,
      title: "Fast Delivery",
      description: "Quick turnaround without compromising quality",
    },
    {
      icon: Shield,
      title: "Reliable & Secure",
      description: "Built with best practices and security in mind",
    },
    {
      icon: TrendingUp,
      title: "Growth Focused",
      description: "Websites designed to help your business scale",
    },
    {
      icon: Users,
      title: "Client First",
      description: "Your satisfaction is our top priority",
    },
    {
      icon: Code,
      title: "Expert Team",
      description: "Experienced developers and designers dedicated to excellence",
    },
    {
      icon: Lightbulb,
      title: "Custom Solutions",
      description: "Tailored websites built specifically for your unique needs",
    },
    {
      icon: Headphones,
      title: "Ongoing Support",
      description: "Dedicated support and maintenance after launch",
    },
    {
      icon: Rocket,
      title: "Latest Technology",
      description: "Built with cutting-edge tools and frameworks",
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
            About <span className="text-gradient">Devaura Tech</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We're a passionate team of developers and designers crafting exceptional digital experiences
          </p>
        </motion.div>

        {/* Who We Are */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 bg-card border border-border rounded-3xl p-8 md:p-12"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-accent flex items-center justify-center glow-effect">
              <Award size={24} className="text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold">Who We Are</h2>
          </div>
          <p className="text-lg text-muted-foreground leading-relaxed mb-4">
            Devaura Tech is a modern web development agency specializing in creating stunning, high-performance websites. 
            We combine cutting-edge technology with creative design to deliver digital solutions that drive results.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Our team brings together years of experience in web development, UI/UX design, and digital strategy 
            to help businesses establish a powerful online presence.
          </p>
        </motion.section>

        {/* Our Mission */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 bg-gradient-accent rounded-3xl p-8 md:p-12 glow-effect"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
              <Target size={24} className="text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">Our Mission</h2>
          </div>
          <p className="text-lg text-white/90 leading-relaxed">
            To empower businesses with innovative web solutions that are not only visually stunning but also 
            functionally superior. We believe every business deserves a digital presence that truly represents 
            their brand and helps them achieve their goals.
          </p>
        </motion.section>

        {/* Why Choose Us */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-center mb-12">
            Why Choose <span className="text-gradient">Us</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-card border border-border rounded-2xl p-6 hover:border-primary transition-all hover:glow-effect group"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-accent flex items-center justify-center mb-4 group-hover:glow-effect transition-all">
                  <reason.icon size={28} className="text-white" />
                </div>
                <h3 className="text-xl font-heading font-semibold mb-2">{reason.title}</h3>
                <p className="text-muted-foreground">{reason.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Team Section */}
        {!isLoadingTeam && team.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
              Meet Our <span className="text-gradient">Team</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12">
              A dedicated group of professionals committed to bringing your vision to life
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {team.map((member, index) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="bg-card border border-border rounded-2xl p-6 hover:border-primary transition-all hover:glow-effect group"
                >
                  {member.image ? (
                    <img src={member.image} alt={member.name} className="w-24 h-24 rounded-full object-cover mx-auto mb-4" />
                  ) : (
                    <div className="w-24 h-24 rounded-full bg-gradient-accent mx-auto mb-4 glow-effect flex items-center justify-center text-3xl font-bold text-white">
                      {member.name.charAt(0)}
                    </div>
                  )}
                  <h3 className="text-xl font-heading font-semibold mb-1">{member.name}</h3>
                  <p className="text-primary text-sm mb-3">{member.role}</p>
                  {member.bio && <p className="text-muted-foreground text-sm mb-3">{member.bio}</p>}
                  {member.skills && member.skills.length > 0 && (
                    <div className="flex flex-wrap gap-2 justify-center">
                      {member.skills.map((skill) => (
                        <span key={skill} className="px-2 py-1 rounded-full bg-secondary text-foreground text-xs font-medium">
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}
      </div>
    </div>
  );
};

export default About;
