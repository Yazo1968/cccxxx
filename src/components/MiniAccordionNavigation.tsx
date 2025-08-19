"use client"

import type React from "react"
import { useLocation } from "react-router-dom"
import { ArrowRight } from "lucide-react"

interface NavigationItem {
  id: string
  title: string
  shortTitle: string
  href: string
}

const MiniAccordionNavigation = () => {
  const location = useLocation()
  const currentPath = location.pathname

  const navigationItems: NavigationItem[] = [
    {
      id: "executive-summary",
      title: "Executive Summary",
      shortTitle: "Executive",
      href: "/executive-summary"
    },
    {
      id: "foundation",
      title: "Foundation & Current State",
      shortTitle: "Foundation",
      href: "/foundation-current-state"
    },
    {
      id: "challenge",
      title: "Challenge & Strategic Question",
      shortTitle: "Challenge",
      href: "/challenge-strategic-question"
    },
    {
      id: "solution",
      title: "The Two-Fold Solution Concept",
      shortTitle: "Solution",
      href: "/solution-two-fold"
    },
    {
      id: "validation",
      title: "Validation & Call to Action",
      shortTitle: "Validation",
      href: "/validation-call-to-action"
    },
    {
      id: "valuation",
      title: "Valuation Impact Analysis",
      shortTitle: "Valuation",
      href: "/valuation-impact"
    }
  ]

  const handleNavigation = (href: string) => {
    window.location.href = href
  }

  return (
    <div className="lg:justify-self-end">
      {/* Mobile/Tablet: Compact dropdown style */}
      <div className="block md:hidden">
        <div className="relative">
          <select 
            value={currentPath} 
            onChange={(e) => handleNavigation(e.target.value)}
            className="appearance-none bg-white/10 backdrop-blur-xl border border-white/20 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#00C3CC] min-w-[200px]"
          >
            {navigationItems.map((item) => (
              <option key={item.id} value={item.href} className="bg-black text-white">
                {item.title}
              </option>
            ))}
          </select>
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
            <ArrowRight className="w-4 h-4 text-white/70 rotate-90" />
          </div>
        </div>
      </div>

      {/* Desktop: 3x2 Button Matrix */}
      <div className="hidden md:grid grid-cols-3 gap-3 w-[450px]">
        {navigationItems.map((item, index) => {
          const isActive = currentPath === item.href

          return (
            <div
              key={item.id}
              className="relative cursor-pointer group"
              onClick={() => handleNavigation(item.href)}
            >
              {/* Active glow effect behind button */}
              {isActive && (
                <div 
                  className="absolute inset-0 bg-[#00C3CC]/20 blur-xl"
                  style={{
                    transform: "skewX(-12deg)"
                  }}
                />
              )}
              
              {/* Main button with parallelogram shape */}
              <button
                className={`
                  relative w-full px-5 py-3 text-sm font-medium
                  transition-all duration-300 ease-out
                  border-t-2 border-b-2 border-l border-r
                  ${isActive 
                    ? "text-[#00C3CC] border-t-[#00C3CC] border-b-[#00C3CC] border-l-[#00C3CC]/30 border-r-[#00C3CC]/30 shadow-[0_0_25px_rgba(0,195,204,0.4)]" 
                    : "text-white/80 border-t-[#00C3CC]/50 border-b-[#00C3CC]/50 border-l-transparent border-r-transparent hover:text-white hover:border-t-[#00C3CC] hover:border-b-[#00C3CC] hover:shadow-[0_0_15px_rgba(0,195,204,0.2)]"
                  }
                `}
                style={{
                  transform: "skewX(-12deg)",
                  background: "transparent"
                }}
              >
                <span 
                  className="relative z-10 flex items-center justify-center gap-2"
                  style={{ transform: "skewX(12deg)" }}
                >
                  <span className="text-xs opacity-60">{index + 1}.</span>
                  <span className="font-semibold">{item.shortTitle}</span>
                </span>
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default MiniAccordionNavigation