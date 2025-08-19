import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const Landing = () => {
  const navigate = useNavigate();
  const [videoEnded, setVideoEnded] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Video Background */}
      <video 
        autoPlay 
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        preload="metadata"
        onEnded={() => setVideoEnded(true)}
      >
        <source src="/rwa%20videos/Logo%20Reveal_720p.mp4" type="video/mp4" />
        <source src="/rwa%20videos/Logo%20Reveal_720p.webm" type="video/webm" />
        Your browser does not support the video tag.
      </video>
      
      {/* Dark overlay for better text readability */}
      <div className={`absolute inset-0 bg-black/50 transition-opacity duration-1000 ${videoEnded ? 'opacity-70' : 'opacity-30'}`}></div>
      
      {/* Background geometric pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 border border-white/20 rotate-45 animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 border border-white/30 rotate-12 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-10 w-16 h-16 border border-white/20 rotate-45 animate-pulse delay-500"></div>
      </div>

      {/* Enter button - shown after video ends */}
      {videoEnded && (
        <div className="absolute bottom-64 left-1/2 transform -translate-x-1/2 z-20 text-center animate-fade-in">
          <Button 
            onClick={() => navigate("/presentation")}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold"
          >
            Enter Presentation
          </Button>
        </div>
      )}
    </div>
  );
};

export default Landing;