import { careerEvents } from "@/app/data";
import SectionHeader from "../section-header";
import { ScrollTimeline } from "@/components/ui/scroll-timeline";

export const Experience = () => {
  return (
    <div id="career">      
        <SectionHeader
          title="My"
          highlightedWord="Experiences"
          description="A journey through my work, growth, and impact."
        />
      <ScrollTimeline
        events={careerEvents}        
        animationOrder="staggered"
        cardAlignment="alternating"
        cardVariant="elevated"
        parallaxIntensity={0.15}
        revealAnimation="fade"
        progressIndicator={true}
        lineColor="bg-primary/20"
        activeColor="bg-primary"
        progressLineWidth={3}
        progressLineCap="round"
      />
    </div>
  );  
};
