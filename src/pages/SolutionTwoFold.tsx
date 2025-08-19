import SimpleTabs from "@/components/SimpleTabs";
import IframeSlide from "@/components/IframeSlide";
import MiniAccordionNavigation from "@/components/MiniAccordionNavigation";
import Logo from "@/components/Logo";

const SolutionTwoFold = () => {
  const tabs = [
    {
      id: "strategy",
      label: "Two-Fold Strategy",
      mobileLabel: "Strategy",
      content: (
        <IframeSlide 
          src="/latest-rwa_presentation_slides/slide_10.html"
          title="Two-Fold Strategy Overview"
          className="w-full"
        />
      )
    },
    {
      id: "internal",
      label: "Internal Transformation",
      mobileLabel: "Internal",
      content: (
        <IframeSlide 
          src="/latest-rwa_presentation_slides/slide_11.html"
          title="Internal Transformation Framework"
          className="w-full"
        />
      )
    },
    {
      id: "rwa-tech",
      label: "RWA Technology",
      mobileLabel: "RWA Tech",
      content: (
        <IframeSlide 
          src="/latest-rwa_presentation_slides/slide_12.html"
          title="RWA Technology Development"
          className="w-full"
        />
      )
    },
    {
      id: "advantages",
      label: "Strategic Advantages",
      mobileLabel: "Advantages",
      content: (
        <IframeSlide 
          src="/latest-rwa_presentation_slides/slide_13.html"
          title="Strategic Advantages Analysis"
          className="w-full"
        />
      )
    },
    {
      id: "opportunity",
      label: "Market Opportunity",
      mobileLabel: "Opportunity",
      content: (
        <IframeSlide 
          src="/latest-rwa_presentation_slides/slide_14.html"
          title="Market Opportunity Assessment"
          className="w-full"
        />
      )
    },
    {
      id: "questions",
      label: "Key Questions",
      mobileLabel: "Questions",
      content: (
        <IframeSlide 
          src="/latest-rwa_presentation_slides/slide_15.html"
          title="Key Strategic Questions"
          className="w-full"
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
              The Solution - Two-Fold Concept
            </h1>
            <p className="text-lg text-muted-foreground">
              RWA's dual strategy: internal modernization and external market expansion for competitive advantage.
            </p>
          </div>
          
          <div className="lg:justify-self-end lg:self-start">
            <MiniAccordionNavigation />
          </div>
        </div>

        {/* Content Section - Full Width */}
        <SimpleTabs tabs={tabs} defaultTab="strategy" />
      </main>
    </div>
  );
};

export default SolutionTwoFold;