import SimpleTabs from "@/components/SimpleTabs";
import MarketDynamics from "@/components/MarketDynamics";
import IframeSlide from "@/components/IframeSlide";
import MiniAccordionNavigation from "@/components/MiniAccordionNavigation";
import Logo from "@/components/Logo";

const FoundationCurrentState = () => {
  const tabs = [
    {
      id: "executive",
      label: "Introduction",
      mobileLabel: "Intro",
      content: (
        <IframeSlide 
          src="/latest-rwa_presentation_slides/slide_01.html"
          title="Introduction"
        />
      )
    },
    {
      id: "foundation",
      label: "Foundation",
      mobileLabel: "Foundation",
      content: (
        <IframeSlide 
          src="/latest-rwa_presentation_slides/slide_02.html"
          title="Foundation Details"
        />
      )
    },
    {
      id: "current",
      label: "Current Model",
      mobileLabel: "Current",
      content: (
        <IframeSlide 
          src="/latest-rwa_presentation_slides/slide_03.html"
          title="Current Model"
        />
      )
    },
    {
      id: "market",
      label: "Market Dynamics",
      mobileLabel: "Market",
      content: <MarketDynamics />
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-4">
        {/* Header Section - Two Columns */}
        <div className="mb-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <Logo size="small" className="mb-2" />
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Foundation & Current State
            </h1>
            <p className="text-lg text-muted-foreground">
              Comprehensive analysis of RWA's foundation, current operating model, and market dynamics
            </p>
          </div>
          
          <div className="lg:justify-self-end lg:self-start">
            <MiniAccordionNavigation />
          </div>
        </div>

        {/* Content Section - Full Width */}
        <SimpleTabs tabs={tabs} defaultTab="executive" />
      </main>
    </div>
  );
};

export default FoundationCurrentState;