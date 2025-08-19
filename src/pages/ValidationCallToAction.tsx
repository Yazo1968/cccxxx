import SimpleTabs from "@/components/SimpleTabs";
import IframeSlide from "@/components/IframeSlide";
import MiniAccordionNavigation from "@/components/MiniAccordionNavigation";
import Logo from "@/components/Logo";

const ValidationCallToAction = () => {
  const tabs = [
    {
      id: "frameworks",
      label: "Evaluation Frameworks",
      mobileLabel: "Frameworks",
      content: (
        <IframeSlide 
          src="/latest-rwa_presentation_slides/slide_16.html"
          title="Evaluation Frameworks"
          className="w-full"
        />
      )
    },
    {
      id: "scorecard",
      label: "Balanced Scorecard",
      mobileLabel: "Scorecard",
      content: (
        <IframeSlide 
          src="/latest-rwa_presentation_slides/slide_17.html"
          title="Balanced Scorecard Impact"
          className="w-full"
        />
      )
    },
    {
      id: "risk",
      label: "Risk Framework",
      mobileLabel: "Risk",
      content: (
        <IframeSlide 
          src="/latest-rwa_presentation_slides/slide_18.html"
          title="Risk Management Framework"
          className="w-full"
        />
      )
    },
    {
      id: "value",
      label: "Value Creation",
      mobileLabel: "Value",
      content: (
        <IframeSlide 
          src="/latest-rwa_presentation_slides/slide_19.html"
          title="Integrated Value Creation"
          className="w-full"
        />
      )
    },
    {
      id: "next-steps",
      label: "Next Steps",
      mobileLabel: "Next Steps",
      content: (
        <IframeSlide 
          src="/latest-rwa_presentation_slides/slide_20.html"
          title="Next Steps & Action Plan"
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
              Validation & Call to Action
            </h1>
            <p className="text-lg text-muted-foreground">
              Validation framework and roadmap for implementing the transformation strategy with measurable outcomes.
            </p>
          </div>
          
          <div className="lg:justify-self-end lg:self-start">
            <MiniAccordionNavigation />
          </div>
        </div>

        {/* Content Section - Full Width */}
        <SimpleTabs tabs={tabs} defaultTab="frameworks" />
      </main>
    </div>
  );
};

export default ValidationCallToAction;