import React from "react";
import { useNavigate } from "react-router-dom";

interface LogoProps {
  size?: "small" | "large";
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ size = "small", className = "" }) => {
  const navigate = useNavigate();
  
  const handleClick = () => {
    navigate("/presentation");
  };

  const logoWidth = size === "large" ? "240" : "144";
  const logoHeight = size === "large" ? "63" : "38";

  return (
    <div 
      onClick={handleClick}
      className={`cursor-pointer group inline-block transition-all duration-300 ${className}`}
    >
      {/* Actual RWA Logo */}
      <img 
        src="/rwa-logo.svg" 
        alt="RWA Armstrong" 
        width={logoWidth}
        height={logoHeight}
        className={`transition-all duration-300 group-hover:scale-105`}
      />
      
      {/* Optional subtitle for large size */}
      {size === "large" && (
        <div className="text-center mt-2">
          <span className="text-white/60 text-sm font-light tracking-widest">TRANSFORMATION</span>
        </div>
      )}
    </div>
  );
};

export default Logo;