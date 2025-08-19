import { useState, ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface Tab {
  id: string;
  label: string;
  mobileLabel?: string;
  content: ReactNode;
  icon?: ReactNode;
  preview?: string;
}

interface EnhancedTabsProps {
  tabs: Tab[];
  defaultTab?: string;
  className?: string;
}

const EnhancedTabs = ({ tabs, defaultTab, className }: EnhancedTabsProps) => {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);

  const activeIndex = tabs.findIndex(tab => tab.id === activeTab);

  return (
    <div className={cn("w-full", className)}>
      {/* Enhanced Tab Bar with Glassmorphism */}
      <div className="relative mb-8">
        {/* Background blur effect */}
        <div className="absolute inset-0 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10" />
        
        {/* Active tab indicator */}
        <motion.div
          className="absolute h-full bg-gradient-to-r from-[#00C3CC]/20 to-[#00C3CC]/10 rounded-2xl border border-[#00C3CC]/30"
          layoutId="activeTab"
          initial={false}
          animate={{
            x: `${activeIndex * 100}%`,
            width: `${100 / tabs.length}%`,
          }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 30,
          }}
        />

        <div className="relative flex">
          {tabs.map((tab, index) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              onHoverStart={() => setHoveredTab(tab.id)}
              onHoverEnd={() => setHoveredTab(null)}
              className={cn(
                "flex-1 px-4 py-4 md:px-6 md:py-5 text-sm md:text-base font-medium transition-all focus:outline-none focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 whitespace-nowrap min-h-[60px] flex flex-col items-center justify-center gap-2 relative z-10 rounded-2xl",
                activeTab === tab.id
                  ? "text-white"
                  : "text-white/70 hover:text-white/90"
              )}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Tab Icon */}
              {tab.icon && (
                <motion.div
                  animate={{
                    scale: activeTab === tab.id ? 1.1 : 1,
                    color: activeTab === tab.id ? "#00C3CC" : "#ffffff70"
                  }}
                  transition={{ duration: 0.2 }}
                >
                  {tab.icon}
                </motion.div>
              )}

              {/* Tab Label */}
              <div className="flex flex-col items-center">
                <span className="block md:hidden text-xs">
                  {tab.mobileLabel || tab.label}
                </span>
                <span className="hidden md:block">
                  {tab.label}
                </span>

                {/* Progress Ring */}
                <motion.div
                  className="w-2 h-2 rounded-full mt-1"
                  animate={{
                    backgroundColor: activeTab === tab.id ? "#00C3CC" : "transparent",
                    scale: activeTab === tab.id ? 1 : 0.7,
                  }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              {/* Hover Preview */}
              <AnimatePresence>
                {hoveredTab === tab.id && tab.preview && activeTab !== tab.id && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.9 }}
                    className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 bg-black/90 backdrop-blur-xl border border-white/20 rounded-lg px-3 py-2 text-xs text-white/80 whitespace-normal max-w-48 z-50"
                  >
                    {tab.preview}
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-b-4 border-transparent border-b-black/90" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          ))}
        </div>
      </div>
      
      {/* Enhanced Tab Content with Animations */}
      <div className="relative min-h-[600px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20, filter: "blur(4px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: -20, filter: "blur(4px)" }}
            transition={{
              duration: 0.4,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            className="w-full"
          >
            {tabs.find(tab => tab.id === activeTab)?.content}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default EnhancedTabs;