import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { TrendingUp, Users, Building2, Award, Target, Zap } from "lucide-react";

interface StatItem {
  id: string;
  value: string;
  label: string;
  description: string;
  icon: any;
  color: string;
  change?: string;
  trend?: "up" | "down" | "neutral";
}

interface InteractiveStatsProps {
  className?: string;
}

const InteractiveStats = ({ className }: InteractiveStatsProps) => {
  const [selectedStat, setSelectedStat] = useState<string | null>(null);
  const [isInView, setIsInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const stats: StatItem[] = [
    {
      id: "experience",
      value: "20+",
      label: "Years Experience",
      description: "Two decades of construction industry expertise and innovation",
      icon: Building2,
      color: "#00C3CC",
      change: "+2 years",
      trend: "up"
    },
    {
      id: "projects",
      value: "500+",
      label: "Projects Delivered",
      description: "Successfully completed projects across residential and commercial sectors",
      icon: Target,
      color: "#00B8D4",
      change: "+50 this year",
      trend: "up"
    },
    {
      id: "value",
      value: "₹2.5B",
      label: "Value Created",
      description: "Total project value delivered to clients and stakeholders",
      icon: TrendingUp,
      color: "#0097A7",
      change: "+₹500M",
      trend: "up"
    },
    {
      id: "satisfaction",
      value: "95%",
      label: "Client Satisfaction",
      description: "Consistently high client satisfaction rates across all projects",
      icon: Award,
      color: "#00838F",
      change: "+3%",
      trend: "up"
    },
    {
      id: "team",
      value: "150+",
      label: "Team Members",
      description: "Skilled professionals across engineering, architecture, and project management",
      icon: Users,
      color: "#006064",
      change: "+25 members",
      trend: "up"
    },
    {
      id: "efficiency",
      value: "40%",
      label: "Process Efficiency",
      description: "Improvement in operational efficiency through technology adoption",
      icon: Zap,
      color: "#004D5C",
      change: "+15%",
      trend: "up"
    }
  ];

  // Intersection Observer for animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {/* Header */}
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
        transition={{ duration: 0.6 }}
      >
        <h3 className="text-2xl font-bold text-foreground mb-4">
          Performance Dashboard
        </h3>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Real-time metrics showcasing RWA's growth, capabilities, and market position
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <StatCard
            key={stat.id}
            stat={stat}
            index={index}
            isSelected={selectedStat === stat.id}
            onSelect={setSelectedStat}
            isInView={isInView}
          />
        ))}
      </div>

      {/* Detailed View */}
      {selectedStat && (
        <DetailedStatView
          stat={stats.find(s => s.id === selectedStat)!}
          onClose={() => setSelectedStat(null)}
        />
      )}
    </div>
  );
};

interface StatCardProps {
  stat: StatItem;
  index: number;
  isSelected: boolean;
  onSelect: (id: string | null) => void;
  isInView: boolean;
}

const StatCard = ({ stat, index, isSelected, onSelect, isInView }: StatCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const rotateX = useTransform(mouseY, [-100, 100], [10, -10]);
  const rotateY = useTransform(mouseX, [-100, 100], [-10, 10]);
  
  const springX = useSpring(rotateX, { stiffness: 300, damping: 30 });
  const springY = useSpring(rotateY, { stiffness: 300, damping: 30 });

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(event.clientX - centerX);
    mouseY.set(event.clientY - centerY);
  }

  return (
    <motion.div
      className="relative group cursor-pointer"
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ 
        opacity: isInView ? 1 : 0, 
        y: isInView ? 0 : 30, 
        scale: isInView ? 1 : 0.9 
      }}
      transition={{ 
        delay: index * 0.1, 
        duration: 0.6,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ y: -8 }}
      onClick={() => onSelect(isSelected ? null : stat.id)}
      onMouseMove={handleMouseMove}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => {
        setIsHovered(false);
        mouseX.set(0);
        mouseY.set(0);
      }}
      style={{
        rotateX: isHovered ? springX : 0,
        rotateY: isHovered ? springY : 0,
        transformStyle: "preserve-3d"
      }}
    >
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 blur-xl"
        style={{ backgroundColor: stat.color }}
        animate={{ 
          opacity: isHovered ? 0.2 : 0,
          scale: isHovered ? 1.05 : 1
        }}
        transition={{ duration: 0.3 }}
      />

      {/* Card */}
      <motion.div
        className="relative p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 overflow-hidden"
        animate={{
          backgroundColor: isSelected ? "rgba(255, 255, 255, 0.1)" : "rgba(255, 255, 255, 0.05)",
          borderColor: isSelected ? stat.color : "rgba(255, 255, 255, 0.1)",
        }}
        transition={{ duration: 0.3 }}
      >
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-gradient-to-br from-white to-transparent transform translate-x-16 -translate-y-16" />
        </div>

        {/* Content */}
        <div className="relative z-10">
          {/* Icon and trend */}
          <div className="flex items-center justify-between mb-4">
            <motion.div
              className="p-3 rounded-xl"
              style={{ backgroundColor: `${stat.color}20` }}
              animate={{
                scale: isHovered ? 1.1 : 1,
                rotateZ: isHovered ? 5 : 0,
              }}
            >
              <stat.icon size={24} style={{ color: stat.color }} />
            </motion.div>

            {stat.trend && (
              <motion.div
                className="flex items-center space-x-1 text-xs font-medium"
                style={{ color: stat.color }}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <TrendingUp size={12} />
                <span>{stat.change}</span>
              </motion.div>
            )}
          </div>

          {/* Value */}
          <motion.div 
            className="text-3xl font-bold mb-2"
            style={{ color: stat.color }}
            initial={{ scale: 0 }}
            animate={{ scale: isInView ? 1 : 0 }}
            transition={{ 
              delay: 0.4 + index * 0.1, 
              type: "spring", 
              stiffness: 200 
            }}
          >
            {stat.value}
          </motion.div>

          {/* Label */}
          <div className="text-sm font-medium text-muted-foreground mb-2">
            {stat.label}
          </div>

          {/* Description preview */}
          <div className="text-xs text-muted-foreground/80 line-clamp-2">
            {stat.description}
          </div>

          {/* Expand indicator */}
          <motion.div
            className="absolute bottom-2 right-2 w-2 h-2 rounded-full"
            style={{ backgroundColor: stat.color }}
            animate={{
              scale: isHovered ? [1, 1.5, 1] : 1,
              opacity: isHovered ? [0.5, 1, 0.5] : 0.5,
            }}
            transition={{
              duration: isHovered ? 1.5 : 0.3,
              repeat: isHovered ? Infinity : 0,
            }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

interface DetailedStatViewProps {
  stat: StatItem;
  onClose: () => void;
}

const DetailedStatView = ({ stat, onClose }: DetailedStatViewProps) => {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="relative max-w-lg w-full p-8 rounded-3xl bg-background border border-white/20 shadow-2xl"
        initial={{ scale: 0.8, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 20 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 transition-colors"
          onClick={onClose}
        >
          <div className="w-4 h-4 relative">
            <div className="absolute inset-0 w-0.5 bg-white/60 transform rotate-45 origin-center" />
            <div className="absolute inset-0 w-0.5 bg-white/60 transform -rotate-45 origin-center" />
          </div>
        </button>

        {/* Content */}
        <div className="text-center">
          <div className="mb-6">
            <div 
              className="inline-flex p-4 rounded-2xl mb-4"
              style={{ backgroundColor: `${stat.color}20` }}
            >
              <stat.icon size={32} style={{ color: stat.color }} />
            </div>
            
            <h3 className="text-2xl font-bold text-foreground mb-2">
              {stat.label}
            </h3>
            
            <div 
              className="text-4xl font-bold mb-4"
              style={{ color: stat.color }}
            >
              {stat.value}
            </div>
          </div>

          <p className="text-muted-foreground leading-relaxed">
            {stat.description}
          </p>

          {stat.change && (
            <div className="mt-6 inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/10">
              <TrendingUp size={16} style={{ color: stat.color }} />
              <span className="text-sm font-medium" style={{ color: stat.color }}>
                {stat.change}
              </span>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default InteractiveStats;