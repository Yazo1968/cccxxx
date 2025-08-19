import { useParams, Navigate } from "react-router-dom";
import IframeSlide from "@/components/IframeSlide";

const Slide = () => {
  const { slideNumber } = useParams<{ slideNumber: string }>();
  
  const slideNum = parseInt(slideNumber || "1");
  
  // Validate slide number
  if (isNaN(slideNum) || slideNum < 1 || slideNum > 20) {
    return <Navigate to="/slide/1" replace />;
  }
  
  // Pad slide number with leading zero if needed
  const paddedSlideNum = slideNum.toString().padStart(2, '0');
  
  // Construct the path to the latest presentation slides
  const slidePath = `/latest-rwa_presentation_slides/slide_${paddedSlideNum}.html`;
  
  return (
    <IframeSlide
      src={slidePath}
      title={`Slide ${slideNum}`}
      className="w-full h-screen bg-background"
    />
  );
};

export default Slide;