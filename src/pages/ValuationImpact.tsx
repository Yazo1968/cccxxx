import SimpleTabs from "@/components/SimpleTabs";
import IframeSlide from "@/components/IframeSlide";
import MiniAccordionNavigation from "@/components/MiniAccordionNavigation";
import Logo from "@/components/Logo";

const ValuationImpact = () => {
  const tabs = [
    {
      id: "profit",
      label: "Profit Utilization",
      mobileLabel: "Profit",
      content: (
        <IframeSlide 
          src="/latest-rwa_presentation_slides/slide_21.html"
          title="Profit Utilization Strategy"
        />
      )
    },
    {
      id: "evidence",
      label: "Market Evidence",
      mobileLabel: "Evidence",
      content: (
        <IframeSlide 
          src="/latest-rwa_presentation_slides/slide_22.html"
          title="Market Evidence"
        />
      )
    },
    {
      id: "scenarios",
      label: "Valuation Scenarios",
      mobileLabel: "Scenarios",
      content: (
        <IframeSlide 
          src="/latest-rwa_presentation_slides/slide_23.html"
          title="Risk-Adjusted Valuation Scenarios"
        />
      )
    },
    {
      id: "roadmap",
      label: "Execution Roadmap",
      mobileLabel: "Roadmap",
      content: (
        <IframeSlide 
          src="/latest-rwa_presentation_slides/slide_24.html"
          title="Execution Roadmap"
        />
      )
    },
    {
      id: "framework",
      label: "Decision Framework",
      mobileLabel: "Framework",
      content: (
        <IframeSlide 
          src="/latest-rwa_presentation_slides/slide_25.html"
          title="Board Decision Framework"
        />
      )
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
              Valuation Impact
            </h1>
            <p className="text-lg text-muted-foreground">
              Comprehensive valuation analysis and strategic impact assessment
            </p>
          </div>
          
          <div className="lg:justify-self-end lg:self-start">
            <MiniAccordionNavigation />
          </div>
        </div>

        {/* Content Section - Full Width */}
        <SimpleTabs tabs={tabs} defaultTab="profit" />
      </main>
    </div>
  );
};

export default ValuationImpact;