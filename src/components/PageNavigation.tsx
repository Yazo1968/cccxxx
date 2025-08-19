import { useLocation } from "react-router-dom";

const PageNavigation = () => {
  const location = useLocation();
  const currentPath = location.pathname;

  const pages = [
    { path: "/executive-summary", title: "Executive Summary" },
    { path: "/foundation-current-state", title: "Foundation & Current State" },
    { path: "/challenge-strategic-question", title: "Challenge & Strategic Question" },
    { path: "/solution-two-fold", title: "Solution Two-Fold" },
    { path: "/validation-call-to-action", title: "Validation & Call to Action" },
    { path: "/valuation-impact", title: "Valuation Impact" }
  ];

  return (
    <div className="lg:justify-self-end">
      <div className="grid grid-cols-3 gap-2 max-w-2xl">
        {pages.map((page) => (
          currentPath === page.path ? (
            <div key={page.path} className="p-[5px] bg-primary border text-xs text-primary-foreground font-medium text-center">
              {page.title}
            </div>
          ) : (
            <a 
              key={page.path}
              href={page.path} 
              className="block p-[5px] bg-card border text-xs text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors text-center"
            >
              {page.title}
            </a>
          )
        ))}
      </div>
    </div>
  );
};

export default PageNavigation;