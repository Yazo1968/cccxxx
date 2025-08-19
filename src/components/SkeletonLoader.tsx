import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SkeletonLoaderProps {
  className?: string;
  variant?: "text" | "card" | "image" | "tab" | "stat" | "hero";
  count?: number;
  animate?: boolean;
}

const SkeletonLoader = ({ 
  className, 
  variant = "text", 
  count = 1, 
  animate = true 
}: SkeletonLoaderProps) => {
  const shimmerVariants = {
    initial: { backgroundPosition: "-200px 0" },
    animate: { 
      backgroundPosition: "calc(200px + 100%) 0",
      transition: {
        duration: 2,
        ease: "linear",
        repeat: Infinity,
      }
    }
  };

  const skeletonBase = cn(
    "bg-gradient-to-r from-white/5 via-white/10 to-white/5 bg-[length:200px_100%] rounded",
    animate && "animate-pulse",
    className
  );

  const renderSkeleton = (index: number) => {
    switch (variant) {
      case "text":
        return (
          <motion.div
            key={index}
            className={cn(skeletonBase, "h-4 w-full mb-2")}
            variants={animate ? shimmerVariants : undefined}
            initial="initial"
            animate="animate"
            style={{
              backgroundImage: animate 
                ? "linear-gradient(90deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.15) 50%, rgba(255,255,255,0.05) 100%)"
                : undefined
            }}
          />
        );

      case "card":
        return (
          <motion.div
            key={index}
            className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            {/* Header skeleton */}
            <div className="flex items-center justify-between mb-4">
              <motion.div
                className={cn(skeletonBase, "w-12 h-12 rounded-xl")}
                variants={animate ? shimmerVariants : undefined}
                initial="initial"
                animate="animate"
                style={{
                  backgroundImage: animate 
                    ? "linear-gradient(90deg, rgba(0,195,204,0.1) 0%, rgba(0,195,204,0.2) 50%, rgba(0,195,204,0.1) 100%)"
                    : undefined
                }}
              />
              <motion.div
                className={cn(skeletonBase, "w-16 h-4")}
                variants={animate ? shimmerVariants : undefined}
                initial="initial"
                animate="animate"
              />
            </div>

            {/* Value skeleton */}
            <motion.div
              className={cn(skeletonBase, "w-20 h-8 mb-2")}
              variants={animate ? shimmerVariants : undefined}
              initial="initial"
              animate="animate"
            />

            {/* Label skeleton */}
            <motion.div
              className={cn(skeletonBase, "w-24 h-4 mb-2")}
              variants={animate ? shimmerVariants : undefined}
              initial="initial"
              animate="animate"
            />

            {/* Description skeleton */}
            <motion.div
              className={cn(skeletonBase, "w-full h-3 mb-1")}
              variants={animate ? shimmerVariants : undefined}
              initial="initial"
              animate="animate"
            />
            <motion.div
              className={cn(skeletonBase, "w-3/4 h-3")}
              variants={animate ? shimmerVariants : undefined}
              initial="initial"
              animate="animate"
            />
          </motion.div>
        );

      case "image":
        return (
          <motion.div
            key={index}
            className={cn(skeletonBase, "w-full aspect-video rounded-lg")}
            variants={animate ? shimmerVariants : undefined}
            initial="initial"
            animate="animate"
            style={{
              backgroundImage: animate 
                ? "linear-gradient(90deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.15) 50%, rgba(255,255,255,0.05) 100%)"
                : undefined
            }}
          />
        );

      case "tab":
        return (
          <div key={index} className="relative mb-8">
            {/* Tab bar skeleton */}
            <div className="relative mb-8">
              <div className="absolute inset-0 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10" />
              <div className="relative flex p-2">
                {[1, 2, 3, 4].map((tabIndex) => (
                  <motion.div
                    key={tabIndex}
                    className="flex-1 px-6 py-5 flex flex-col items-center justify-center gap-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: tabIndex * 0.1 }}
                  >
                    {/* Tab icon skeleton */}
                    <motion.div
                      className={cn(skeletonBase, "w-6 h-6 rounded")}
                      variants={animate ? shimmerVariants : undefined}
                      initial="initial"
                      animate="animate"
                    />
                    {/* Tab label skeleton */}
                    <motion.div
                      className={cn(skeletonBase, "w-20 h-4 rounded")}
                      variants={animate ? shimmerVariants : undefined}
                      initial="initial"
                      animate="animate"
                    />
                    {/* Progress dot skeleton */}
                    <motion.div
                      className={cn(skeletonBase, "w-2 h-2 rounded-full")}
                      variants={animate ? shimmerVariants : undefined}
                      initial="initial"
                      animate="animate"
                    />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Tab content skeleton */}
            <motion.div
              className="w-full h-[600px] rounded-lg bg-white/5 backdrop-blur-sm border border-white/10 p-6"
              variants={animate ? shimmerVariants : undefined}
              initial="initial"
              animate="animate"
              style={{
                backgroundImage: animate 
                  ? "linear-gradient(90deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.15) 50%, rgba(255,255,255,0.05) 100%)"
                  : undefined
              }}
            >
              {/* Content lines */}
              {[1, 2, 3, 4, 5].map((lineIndex) => (
                <motion.div
                  key={lineIndex}
                  className={cn(skeletonBase, "h-4 mb-3")}
                  style={{ width: `${Math.random() * 40 + 60}%` }}
                  variants={animate ? shimmerVariants : undefined}
                  initial="initial"
                  animate="animate"
                />
              ))}
            </motion.div>
          </div>
        );

      case "stat":
        return (
          <motion.div
            key={index}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {[1, 2, 3, 4, 5, 6].map((cardIndex) => (
              <motion.div
                key={cardIndex}
                className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: cardIndex * 0.1 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <motion.div
                    className={cn(skeletonBase, "w-12 h-12 rounded-xl")}
                    variants={animate ? shimmerVariants : undefined}
                    initial="initial"
                    animate="animate"
                  />
                  <motion.div
                    className={cn(skeletonBase, "w-16 h-4")}
                    variants={animate ? shimmerVariants : undefined}
                    initial="initial"
                    animate="animate"
                  />
                </div>
                <motion.div
                  className={cn(skeletonBase, "w-20 h-8 mb-2")}
                  variants={animate ? shimmerVariants : undefined}
                  initial="initial"
                  animate="animate"
                />
                <motion.div
                  className={cn(skeletonBase, "w-32 h-4 mb-2")}
                  variants={animate ? shimmerVariants : undefined}
                  initial="initial"
                  animate="animate"
                />
                <motion.div
                  className={cn(skeletonBase, "w-full h-3 mb-1")}
                  variants={animate ? shimmerVariants : undefined}
                  initial="initial"
                  animate="animate"
                />
                <motion.div
                  className={cn(skeletonBase, "w-3/4 h-3")}
                  variants={animate ? shimmerVariants : undefined}
                  initial="initial"
                  animate="animate"
                />
              </motion.div>
            ))}
          </motion.div>
        );

      case "hero":
        return (
          <div key={index} className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Left column - Title and timeline */}
            <div className="flex flex-col justify-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                {/* Title skeleton */}
                <motion.div
                  className={cn(skeletonBase, "w-3/4 h-12 mb-4")}
                  variants={animate ? shimmerVariants : undefined}
                  initial="initial"
                  animate="animate"
                />
                
                {/* Subtitle skeleton */}
                <motion.div
                  className={cn(skeletonBase, "w-1/2 h-8 mb-4")}
                  variants={animate ? shimmerVariants : undefined}
                  initial="initial"
                  animate="animate"
                />
                
                {/* Description skeleton */}
                <motion.div
                  className={cn(skeletonBase, "w-full h-4 mb-2")}
                  variants={animate ? shimmerVariants : undefined}
                  initial="initial"
                  animate="animate"
                />
                <motion.div
                  className={cn(skeletonBase, "w-5/6 h-4 mb-8")}
                  variants={animate ? shimmerVariants : undefined}
                  initial="initial"
                  animate="animate"
                />

                {/* Timeline skeleton */}
                <div className="space-y-6">
                  {[1, 2, 3, 4].map((timelineIndex) => (
                    <motion.div
                      key={timelineIndex}
                      className="flex items-center space-x-4"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + timelineIndex * 0.1 }}
                    >
                      <motion.div
                        className={cn(skeletonBase, "w-12 h-12 rounded-full")}
                        variants={animate ? shimmerVariants : undefined}
                        initial="initial"
                        animate="animate"
                      />
                      <div>
                        <motion.div
                          className={cn(skeletonBase, "w-12 h-4 mb-1")}
                          variants={animate ? shimmerVariants : undefined}
                          initial="initial"
                          animate="animate"
                        />
                        <motion.div
                          className={cn(skeletonBase, "w-24 h-3")}
                          variants={animate ? shimmerVariants : undefined}
                          initial="initial"
                          animate="animate"
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Right column - Stats grid */}
            <div className="flex flex-col justify-center">
              <div className="grid grid-cols-2 gap-4">
                {[1, 2, 3, 4].map((statIndex) => (
                  <motion.div
                    key={statIndex}
                    className="relative p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * statIndex }}
                  >
                    <motion.div
                      className={cn(skeletonBase, "w-16 h-8 mb-2")}
                      variants={animate ? shimmerVariants : undefined}
                      initial="initial"
                      animate="animate"
                    />
                    <motion.div
                      className={cn(skeletonBase, "w-20 h-4")}
                      variants={animate ? shimmerVariants : undefined}
                      initial="initial"
                      animate="animate"
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        );

      default:
        return renderSkeleton(index);
    }
  };

  return (
    <div className={className}>
      {Array.from({ length: count }, (_, index) => renderSkeleton(index))}
    </div>
  );
};

export default SkeletonLoader;