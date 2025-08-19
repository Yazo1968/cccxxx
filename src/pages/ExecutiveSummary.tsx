import IframeSlide from "@/components/IframeSlide";
import MiniAccordionNavigation from "@/components/MiniAccordionNavigation";
import Logo from "@/components/Logo";

const ExecutiveSummary = () => {
  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-4">
        {/* Header Section - Two Columns */}
        <div className="mb-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <Logo size="small" className="mb-2" />
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Executive Summary
            </h1>
            <p className="text-lg text-muted-foreground">
              High-level overview of RWA's strategic transformation initiative
            </p>
          </div>
          
          <div className="lg:justify-self-end lg:self-start">
            <MiniAccordionNavigation />
          </div>
        </div>

        {/* Content Section - Full Width */}
        <IframeSlide 
          src="/latest-rwa_presentation_slides/executive summary.html"
          title="Executive Summary"
        />
      </main>
    </div>
  );
};

export default ExecutiveSummary;