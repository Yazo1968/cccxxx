import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Building2, TrendingUp, Users, Award } from "lucide-react";

interface AnimatedHeroProps {
  title: string;
  subtitle: string;
  description: string;
}

const AnimatedHero = ({ title, subtitle, description }: AnimatedHeroProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const timelineEvents = [
    { year: "2000", event: "Company Founded", icon: Building2 },
    { year: "2010", event: "Regional Expansion", icon: TrendingUp },
    { year: "2020", event: "100+ Projects", icon: Users },
    { year: "2024", event: "Industry Leader", icon: Award },
  ];

  const stats = [
    { value: "20+", label: "Years Experience", delay: 0 },
    { value: "500+", label: "Projects Completed", delay: 0.1 },
    { value: "₹2.5B", label: "Value Created", delay: 0.2 },
    { value: "95%", label: "Client Satisfaction", delay: 0.3 },
  ];

  return (
    <div ref={ref} className="relative overflow-hidden">
      {/* Animated Background */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y, opacity }}
      >
        {/* Floating geometric shapes */}
        <motion.div
          className="absolute top-20 left-10 w-16 h-16 border border-[#00C3CC]/30 rotate-45"
          animate={{
            rotate: [45, 225, 45],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        
        <motion.div
          className="absolute top-40 right-20 w-12 h-12 bg-[#00C3CC]/20 rounded-full"
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute bottom-20 left-1/4 w-8 h-20 bg-gradient-to-t from-[#00C3CC]/20 to-transparent"
          animate={{
            scaleY: [1, 1.3, 1],
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Main Title Section */}
        <div className="flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.h1 
              className="text-4xl lg:text-5xl font-bold text-foreground mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
            >
              {title}
            </motion.h1>
            
            <motion.h2
              className="text-xl lg:text-2xl font-semibold mb-4"
              style={{ color: '#00C3CC' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              {subtitle}
            </motion.h2>
            
            <motion.p 
              className="text-lg text-muted-foreground leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              {description}
            </motion.p>
          </motion.div>

          {/* Company Timeline */}
          <motion.div
            className="mt-8 relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <h3 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">
              Our Journey
            </h3>
            
            <div className="relative">
              {/* Timeline line */}
              <motion.div
                className="absolute left-6 top-0 w-0.5 bg-gradient-to-b from-[#00C3CC] to-transparent"
                initial={{ height: 0 }}
                animate={{ height: "100%" }}
                transition={{ delay: 0.7, duration: 1.2 }}
              />

              {/* Timeline events */}
              <div className="space-y-6">
                {timelineEvents.map((event, index) => (
                  <motion.div
                    key={event.year}
                    className="flex items-center space-x-4"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + index * 0.1, duration: 0.5 }}
                  >
                    <motion.div
                      className="w-12 h-12 rounded-full bg-[#00C3CC]/20 border-2 border-[#00C3CC] flex items-center justify-center"
                      whileHover={{ scale: 1.1 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      <event.icon size={16} color="#00C3CC" />
                    </motion.div>
                    
                    <div>
                      <div className="text-sm font-bold text-[#00C3CC]">{event.year}</div>
                      <div className="text-sm text-muted-foreground">{event.event}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Dashboard */}
        <div className="flex flex-col justify-center">
          <motion.div
            className="grid grid-cols-2 gap-4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="relative p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + stat.delay, duration: 0.5 }}
                whileHover={{ 
                  y: -5,
                  scale: 1.02,
                  boxShadow: "0 20px 40px rgba(0, 195, 204, 0.1)"
                }}
              >
                {/* Glow effect */}
                <motion.div
                  className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#00C3CC]/5 to-transparent opacity-0"
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
                
                <div className="relative z-10">
                  <motion.div 
                    className="text-2xl lg:text-3xl font-bold mb-2"
                    style={{ color: '#00C3CC' }}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ 
                      delay: 0.8 + stat.delay, 
                      type: "spring", 
                      stiffness: 200 
                    }}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-sm text-muted-foreground font-medium">
                    {stat.label}
                  </div>
                </div>

                {/* Corner accent */}
                <div className="absolute top-2 right-2 w-2 h-2 bg-[#00C3CC]/50 rounded-full" />
              </motion.div>
            ))}
          </motion.div>

          {/* Call to action pulse */}
          <motion.div
            className="mt-8 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          >
            <motion.div
              className="inline-flex items-center space-x-2 text-sm text-[#00C3CC] font-medium"
              animate={{
                scale: [1, 1.05, 1],
                opacity: [0.8, 1, 0.8],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <span>Explore our transformation journey</span>
              <motion.div
                className="w-2 h-2 bg-[#00C3CC] rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AnimatedHero;