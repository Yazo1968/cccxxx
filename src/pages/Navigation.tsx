"use client"

import type React from "react"
import { useState, useRef } from "react"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import SplineBackground from "@/components/SplineBackground"
import Logo from "@/components/Logo"


interface NavigationItem {
  id: string
  title: string
  description: string
  href: string
  backgroundImage: string
}

const Index = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const navigationItems: NavigationItem[] = [
    {
      id: "executive-summary",
      title: "Executive Summary",
      description: "Strategic overview and key transformation insights",
      href: "/executive-summary",
      backgroundImage: "/images/stacked-geometric-volumes.png"
    },
    {
      id: "foundation",
      title: "Foundation & Current State",
      description: "Comprehensive analysis of RWA's foundation and market",
      href: "/foundation-current-state",
      backgroundImage: "/images/blue-financial-building.png"
    },
    {
      id: "challenge",
      title: "Challenge & Strategic Question", 
      description: "Analysis of technological disruption and threats",
      href: "/challenge-strategic-question",
      backgroundImage: "/images/geometric-crystal-building.png"
    },
    {
      id: "solution",
      title: "The Two-Fold Solution Concept",
      description: "Dual strategy for internal modernization and expansion", 
      href: "/solution-two-fold",
      backgroundImage: "/images/lattice-structure-tower.png"
    },
    {
      id: "validation",
      title: "Validation & Call to Action",
      description: "Implementation framework and transformation roadmap",
      href: "/validation-call-to-action", 
      backgroundImage: "/images/modern-blue-atrium.png"
    },
    {
      id: "valuation",
      title: "Valuation Impact Analysis",
      description: "Financial analysis and value creation assessment",
      href: "/valuation-impact",
      backgroundImage: "/images/angular-modular-building.png"
    }
  ]

  const handleNavigation = (href: string) => {
    window.location.href = href
  }

  return (
    <div className="min-h-screen relative">
      <SplineBackground />
      <main className="container mx-auto px-4 relative z-10 flex flex-col items-center justify-center min-h-screen">
        <div className="mb-12 text-center">
          <Logo size="large" className="mb-4 justify-center" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Navigate through the strategic analysis and transformation roadmap for RWA's future growth and competitive positioning.
          </p>
        </div>

        <div className="flex items-center justify-center gap-1 h-80 px-8 transition-transform duration-700 relative z-10">
          <div className="absolute inset-0 opacity-10 transition-opacity duration-1000 pointer-events-none">
            <div
              className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[100px] animate-pulse"
              style={{ backgroundColor: "#00C3CC15" }}
            />
            <div
              className="absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full blur-[80px] animate-pulse"
              style={{ backgroundColor: "#00C3CC10", animationDelay: "2s" }}
            />
            <div
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full blur-[60px] animate-pulse"
              style={{ backgroundColor: "#00C3CC08", animationDelay: "4s" }}
            />
          </div>
            {navigationItems.map((item, index) => {
              const isHovered = hoveredIndex === index
              const isExpanded = isHovered

              return (
                <div
                  key={item.id}
                  className={`relative transition-all duration-[800ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] h-full cursor-pointer ${
                    isExpanded ? "w-96 z-30" : hoveredIndex !== null && hoveredIndex !== index ? "w-8 opacity-40" : "w-20"
                  }`}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  onClick={() => handleNavigation(item.href)}
                >
                   {isExpanded && (
                     <>
                       <div
                         className="absolute inset-0 blur-2xl scale-105 opacity-40 transition-all duration-[800ms]"
                         style={{ 
                           background: `linear-gradient(135deg, #00C3CC20, #00C3CC15, #00C3CC18)`,
                           clipPath: "polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)"
                         }}
                       />
                       <div
                         className="absolute inset-0 blur-xl scale-110 transition-all duration-[800ms]"
                         style={{ 
                           background: `linear-gradient(to top, #00C3CC15, transparent)`,
                           clipPath: "polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)"
                         }}
                       />
                     </>
                   )}

                  <div
                    className={`relative w-full h-full backdrop-blur-2xl border overflow-hidden transition-all duration-[800ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)] ${
                      isExpanded
                        ? "bg-white/12 shadow-[0_32px_64px_rgba(0,0,0,0.4),0_16px_32px_rgba(0,195,204,0.15)] border-white/20 scale-[1.02]"
                        : "bg-white/6 shadow-[0_8px_32px_rgba(0,0,0,0.3)] border-white/8 hover:border-white/12"
                    }`}
                    style={{
                      transform: isExpanded ? "skewX(-5deg) scale(1.02)" : "skewX(-8deg)",
                      clipPath: "polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)"
                    }}
                  >
                    <div className="w-full h-full relative">
                      <div
                        className={`absolute inset-0 bg-cover bg-center transition-all duration-[800ms] ${
                          isExpanded ? "scale-100 opacity-60" : "scale-105 blur-[1px] opacity-80"
                        }`}
                        style={{
                          backgroundImage: `url(${item.backgroundImage})`,
                          filter: 'grayscale(100%) sepia(100%) hue-rotate(140deg) saturate(1.5) brightness(0.7)'
                        }}
                      />
                      
                      {isExpanded ? (
                        <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-black/80 via-black/20 to-transparent">
                          <div className="text-center">
                            <h3 className="text-white text-xl font-semibold mb-3 leading-tight">
                              {item.title}
                            </h3>
                            <p className="text-white/80 text-sm mb-4 leading-relaxed">
                              {item.description}
                            </p>
                            <div className="flex items-center justify-center gap-2 text-white/90 text-sm font-medium">
                              <span>Explore Section</span>
                              <ArrowRight className="w-4 h-4" />
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2">
                          <div 
                            className="w-3 h-3 rounded-full animate-pulse" 
                            style={{ 
                              backgroundColor: "#ffffff", 
                              boxShadow: "0 0 12px rgba(255,255,255,0.4)",
                              animation: "pulse 1s cubic-bezier(0.4, 0, 0.6, 1) infinite, throb 0.8s ease-in-out infinite alternate"
                            }}
                          />
                          <div className="w-1 h-8 bg-gradient-to-b from-white/40 to-transparent rounded-full"></div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
        </div>
      </main>
    </div>
  )
}

export default Index;