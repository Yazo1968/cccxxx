import { useState, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface Tab {
  id: string;
  label: string;
  mobileLabel?: string;
  content: ReactNode;
}

interface SimpleTabsProps {
  tabs: Tab[];
  defaultTab?: string;
  className?: string;
}

const SimpleTabs = ({ tabs, defaultTab, className }: SimpleTabsProps) => {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);

  return (
    <div className={cn("w-full", className)}>
      {/* Tab Bar */}
      <div>
        <div className="flex overflow-x-auto scrollbar-hide justify-center">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex-shrink-0 px-2 py-2 md:px-4 md:py-3 text-xs md:text-sm font-medium transition-all focus:outline-none focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 whitespace-nowrap min-h-[44px] flex items-center",
                activeTab === tab.id
                  ? "text-foreground border-b-2 border-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <span className="block md:hidden">{tab.mobileLabel || tab.label}</span>
              <span className="hidden md:block">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>
      
      {/* Tab Content */}
      <div className="mt-6">
        {tabs.find(tab => tab.id === activeTab)?.content}
      </div>
    </div>
  );
};

export default SimpleTabs;