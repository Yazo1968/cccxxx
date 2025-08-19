import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  
  // Generate slide paths for 1-20
  const slides = Array.from({ length: 20 }, (_, i) => `/slide/${i + 1}`);
  
  // Check if we're on a slide page
  const slideMatch = location.pathname.match(/^\/slide\/(\d+)$/);
  const currentSlideNumber = slideMatch ? parseInt(slideMatch[1]) : null;
  const currentSlideIndex = currentSlideNumber ? currentSlideNumber - 1 : -1;
  
  // Check if we're on a main section page
  const mainSections = [
    "/foundation-current-state",
    "/challenge-strategic-question", 
    "/solution-two-fold",
    "/validation-call-to-action"
  ];
  const isOnMainSection = mainSections.includes(location.pathname);
  const showSlideNavigation = true; // Always show slide navigation
  
  const isFirstSlide = currentSlideIndex <= 0;
  const isLastSlide = currentSlideIndex >= slides.length - 1;
  
  const goToPreviousSlide = () => {
    if (currentSlideNumber && currentSlideNumber > 1) {
      navigate(`/slide/${currentSlideNumber - 1}`);
    } else if (!currentSlideNumber) {
      // If not on a slide page, go to slide 1
      navigate('/slide/1');
    }
  };
  
  const goToNextSlide = () => {
    if (currentSlideNumber && currentSlideNumber < 20) {
      navigate(`/slide/${currentSlideNumber + 1}`);
    } else if (!currentSlideNumber) {
      // If not on a slide page, go to slide 1
      navigate('/slide/1');
    }
  };
  
  return (
    <header className="h-header border-b bg-card px-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="p-1">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-80">
            <SheetTitle>Navigation Menu</SheetTitle>
            <SheetDescription>Navigate between different sections of the presentation</SheetDescription>
            <nav className="flex flex-col gap-4 mt-8">
              <Link 
                to="/presentation" 
                className={`px-3 py-2 rounded-md transition-colors ${
                  location.pathname === "/presentation" 
                    ? "bg-active-link text-active-link-foreground" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Home Page
              </Link>
              <Link 
                to="/foundation-current-state" 
                className={`px-3 py-2 rounded-md transition-colors ${
                  location.pathname === "/foundation-current-state" 
                    ? "bg-active-link text-active-link-foreground" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Foundation & Current State
              </Link>
              <Link 
                to="/challenge-strategic-question" 
                className={`px-3 py-2 rounded-md transition-colors ${
                  location.pathname === "/challenge-strategic-question" 
                    ? "bg-active-link text-active-link-foreground" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Challenge & Strategic Question
              </Link>
              <Link 
                to="/solution-two-fold" 
                className={`px-3 py-2 rounded-md transition-colors ${
                  location.pathname === "/solution-two-fold" 
                    ? "bg-active-link text-active-link-foreground" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                The Solution - Two-Fold Concept
              </Link>
              <Link 
                to="/validation-call-to-action" 
                className={`px-3 py-2 rounded-md transition-colors ${
                  location.pathname === "/validation-call-to-action" 
                    ? "bg-active-link text-active-link-foreground" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Validation & Call to Action
              </Link>
              <Link 
                to="/valuation-impact" 
                className={`px-3 py-2 rounded-md transition-colors ${
                  location.pathname === "/valuation-impact" 
                    ? "bg-active-link text-active-link-foreground" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Valuation Impact
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
        <Link to="/presentation" className="flex items-center">
          <img 
            src="/rwa-logo.svg" 
            alt="RW Armstrong" 
            className="h-10 w-auto hover:opacity-80 transition-opacity"
          />
        </Link>
      </div>
      
      {/* Slide Navigation - only show on slide pages */}
      {showSlideNavigation && (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={goToPreviousSlide}
            disabled={currentSlideNumber === 1}
            className="h-8 w-8"
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="sr-only">Previous slide</span>
          </Button>
          
          <div className="flex items-center gap-1 px-3">
            <span className="text-sm text-muted-foreground">
              {currentSlideNumber ? `${currentSlideNumber} / 20` : 'Go to slides'}
            </span>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={goToNextSlide}
            disabled={currentSlideNumber === 20}
            className="h-8 w-8"
          >
            <ChevronRight className="h-4 w-4" />
            <span className="sr-only">Next slide</span>
          </Button>
        </div>
      )}
      
    </header>
  );
};

export default Header;