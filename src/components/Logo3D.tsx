import { motion } from "framer-motion";

const Logo3D = () => {
  return (
    <motion.div
      className="relative w-32 h-32 mx-auto"
      animate={{
        rotateY: [0, 360],
      }}
      transition={{
        duration: 10,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-accent glow-strong flex items-center justify-center transform-gpu">
        <span className="text-6xl font-heading font-bold text-white">DT</span>
      </div>
      
      {/* Floating Rings */}
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-primary/30"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.5, 0, 0.5],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-electric-blue/30"
        animate={{
          scale: [1, 1.5, 1],
          opacity: [0.3, 0, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
      />
    </motion.div>
  );
};

export default Logo3D;
