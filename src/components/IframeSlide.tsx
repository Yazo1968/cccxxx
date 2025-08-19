import { useState, useRef, useEffect } from "react";
import { Loader2 } from "lucide-react";

interface IframeSlideProps {
  src: string;
  title: string;
  className?: string;
}

const IframeSlide = ({ src, title, className = "" }: IframeSlideProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [iframeHeight, setIframeHeight] = useState<number>(750);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Reset iframe state when src changes
  useEffect(() => {
    setIsLoading(true);
    setHasError(false);
    // Check if it's the executive summary which needs more height
    const isExecutiveSummary = src.includes('executive summary');
    setIframeHeight(isExecutiveSummary ? 7000 : 750);
  }, [src]);

  const handleLoad = () => {
    setHasError(false);

    try {
      const iframe = iframeRef.current;
      if (!iframe) return;

      const doc = iframe.contentDocument || iframe.contentWindow?.document;
      if (!doc) return;

      // Check for meta tag height (primarily for executive summary)
      const metaHeight = doc.querySelector('meta[name="iframe-height"]') as HTMLMetaElement | null;
      if (metaHeight) {
        const height = parseInt(metaHeight.content);
        if (!isNaN(height) && height > 100) {
          setIframeHeight(height);
        }
      }

      // Hide loading after a brief delay to ensure content is rendered
      setTimeout(() => {
        setIsLoading(false);
      }, 300);

    } catch (error) {
      console.error('Error in handleLoad:', error);
      setIsLoading(false);
    }
  };

  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
  };

  return (
    <div className={`relative w-full ${className}`}>
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-background/80 z-10" style={{ minHeight: '400px' }}>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Loading slide...</span>
          </div>
        </div>
      )}

      {hasError && (
        <div className="flex items-center justify-center bg-background p-8">
          <div className="text-center text-muted-foreground">
            <p className="text-lg font-medium">Failed to load slide</p>
            <p className="text-sm">Please check if the file exists: {src}</p>
          </div>
        </div>
      )}

      {!hasError && (
        <iframe
          ref={iframeRef}
          src={src}
          title={title}
          className="w-full block rounded-md"
          style={{ 
            height: `${iframeHeight}px`
          }}
          scrolling="no"
          onLoad={handleLoad}
          onError={handleError}
          loading="lazy"
        />
      )}
    </div>
  );
};

export default IframeSlide;