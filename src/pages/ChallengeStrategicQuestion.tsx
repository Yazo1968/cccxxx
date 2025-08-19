import SimpleTabs from "@/components/SimpleTabs";
import IframeSlide from "@/components/IframeSlide";
import MiniAccordionNavigation from "@/components/MiniAccordionNavigation";
import Logo from "@/components/Logo";

const ChallengeStrategicQuestion = () => {
  const tabs = [
    {
      id: "tech-disruption",
      label: "Tech Disruption",
      mobileLabel: "Tech",
      content: (
        <IframeSlide 
          src="/latest-rwa_presentation_slides/slide_05.html"
          title="Technology Disruption"
        />
      )
    },
    {
      id: "competitive-threats",
      label: "Competitive Threats",
      mobileLabel: "Threats",
      content: (
        <IframeSlide 
          src="/latest-rwa_presentation_slides/slide_06.html"
          title="Competitive Threats"
        />
      )
    },
    {
      id: "closing-window",
      label: "Closing Window",
      mobileLabel: "Window",
      content: (
        <IframeSlide 
          src="/latest-rwa_presentation_slides/slide_07.html"
          title="Closing Window of Opportunity"
        />
      )
    },
    {
      id: "strategic-question",
      label: "Strategic Question",
      mobileLabel: "Question",
      content: (
        <IframeSlide 
          src="/latest-rwa_presentation_slides/slide_08.html"
          title="Strategic Question"
        />
      )
    },
    {
      id: "strategic-options",
      label: "Strategic Options",
      mobileLabel: "Options",
      content: (
        <IframeSlide 
          src="/latest-rwa_presentation_slides/slide_09.html"
          title="Strategic Options"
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
              Challenge & Strategic Question
            </h1>
            <p className="text-lg text-muted-foreground">
              Analysis of technological disruption, competitive threats, and strategic options for RWA's future
            </p>
          </div>
          
          <div className="lg:justify-self-end lg:self-start">
            <MiniAccordionNavigation />
          </div>
        </div>

        {/* Content Section - Full Width */}
        <SimpleTabs tabs={tabs} defaultTab="tech-disruption" />
      </main>
    </div>
  );
};

export default ChallengeStrategicQuestion;