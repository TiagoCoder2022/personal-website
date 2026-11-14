import React, { useRef, useState } from "react";
import {
  motion,
  MotionConfig,
  useMotionValueEvent,  
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export interface TimelineEvent {
  id?: string;
  year: string;
  title: string;
  subtitle?: string;
  description: string;
  icon?: React.ReactNode;
  /** Qualquer cor CSS válida (ex.: "#22d3ee", "hsl(var(--primary))"). */
  color?: string;
}

const ScrollReveal = ({
  children,
  revealAnimation,
  slideFrom,
}: {
  children: React.ReactNode;
  revealAnimation: "fade" | "slide" | "scale" | "flip" | "none";
  slideFrom: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);

  // 0 quando o topo do card entra na base da tela,
  // 1 quando o topo chega a 75% da altura da tela.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 75%"],
  });

  const p = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const none = revealAnimation === "none";
  const opacity = useTransform(p, [0, 1], [none ? 1 : 0, 1]);
  const y = useTransform(p, [0, 1], [revealAnimation === "fade" ? 40 : 0, 0]);
  const x = useTransform(p, [0, 1], [revealAnimation === "slide" ? slideFrom : 0, 0]);
  const scale = useTransform(p, [0, 1], [revealAnimation === "scale" ? 0.9 : 1, 1]);
  const rotateX = useTransform(p, [0, 1], [revealAnimation === "flip" ? -25 : 0, 0]);

  return (
    <motion.div
      ref={ref}
      style={{ opacity, x, y, scale, rotateX, transformPerspective: 800 }}
    >
      {children}
    </motion.div>
  );
};

export interface ScrollTimelineProps {
  events: TimelineEvent[];
  title?: string;
  subtitle?: string;
  animationOrder?: "sequential" | "staggered" | "simultaneous";
  cardAlignment?: "alternating" | "left" | "right";
  lineColor?: string;
  activeColor?: string;
  progressIndicator?: boolean;
  cardVariant?: "default" | "elevated" | "outlined" | "filled";
  cardEffect?: "none" | "glow" | "shadow" | "bounce";
  parallaxIntensity?: number;
  progressLineWidth?: number;
  progressLineCap?: "round" | "square";
  dateFormat?: "text" | "badge";
  className?: string;
  revealAnimation?: "fade" | "slide" | "scale" | "flip" | "none";
  connectorStyle?: "dots" | "line" | "dashed";
  darkMode?: boolean;
}

const DEFAULT_EVENTS: TimelineEvent[] = [
  {
    year: "2023",
    title: "Major Achievement",
    subtitle: "Organization Name",
    description:
      "Description of the achievement or milestone reached during this time period.",
  },
  {
    year: "2022",
    title: "Important Milestone",
    subtitle: "Organization Name",
    description: "Details about this significant milestone and its impact.",
  },
  {
    year: "2021",
    title: "Key Event",
    subtitle: "Organization Name",
    description: "Information about this key event in the timeline.",
  },
];

const VARIANT_CLASSES = {
  default: "bg-card border shadow-sm",
  elevated: "bg-card border border-border/40 shadow-md",
  outlined: "bg-card/50 backdrop-blur border-2 border-primary/20",
  filled: "bg-primary/10 border border-primary/30",
} as const;

const EFFECT_CLASSES = {
  none: "",
  glow: "hover:shadow-lg hover:shadow-primary/30",
  shadow: "hover:shadow-lg hover:-translate-y-1",
  bounce: "hover:scale-[1.03] hover:shadow-md active:scale-[0.97]",
} as const;

export const ScrollTimeline = ({
  events = DEFAULT_EVENTS,
  title ,
  subtitle,  
  cardAlignment = "alternating",
  lineColor = "bg-primary/30",
  progressIndicator = true,
  cardVariant = "default",
  cardEffect = "none",
  parallaxIntensity = 0,
  progressLineWidth = 2,
  progressLineCap = "round",
  dateFormat = "badge",
  revealAnimation = "fade",
  className = "",
  connectorStyle = "line",
  darkMode = false,
}: ScrollTimelineProps) => {

  // Container que envolve SOMENTE a linha + cards (sem o título).
  // É o alvo do scroll, assim o progresso fica alinhado com os cards.
  const timelineRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(-1);

  // 0 quando o topo da timeline chega no centro da tela,
  // 1 quando o final dela chega no centro da tela.
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const progressHeight = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  // Parallax opcional: aplicado num wrapper separado para não brigar
  // com a animação de reveal (que também mexe em "y").
  const parallaxY = useTransform(
    smoothProgress,
    [0, 1],
    [parallaxIntensity * 100, -parallaxIntensity * 100]
  );

  // Marca como ativo o ponto que a "cabeça" da linha já passou.
  useMotionValueEvent(smoothProgress, "change", (v) => {
    const container = timelineRef.current;
    if (!container) return;
    const headY = v * container.offsetHeight;
    let idx = -1;
    itemRefs.current.forEach((el, i) => {
      if (el && el.offsetTop + el.offsetHeight / 2 <= headY) idx = i;
    });
    setActiveIndex((prev) => (prev === idx ? prev : idx));
  });

  // ---------- Conector (linha de fundo) ----------
  const connectorStyleProps: React.CSSProperties = (() => {
    const mask = (value: string, size?: string): React.CSSProperties => ({
      maskImage: value,
      WebkitMaskImage: value,
      ...(size
        ? {
            maskSize: size,
            WebkitMaskSize: size,
            maskRepeat: "repeat-y",
            WebkitMaskRepeat: "repeat-y",
          }
        : {}),
    });
    switch (connectorStyle) {
      case "dots":
        return {
          width: progressLineWidth * 2,
          ...mask(
            "radial-gradient(circle, black 45%, transparent 50%)",
            "100% 14px"
          ),
        };
      case "dashed":
        return {
          width: progressLineWidth,
          ...mask("repeating-linear-gradient(to bottom, black 0 8px, transparent 8px 16px)"),
        };
      default:
        return { width: progressLineWidth };
    }
  })();

  // ---------- Reveal dos cards ----------
  
    

  const isRight = (index: number) =>
    cardAlignment === "right" ||
    (cardAlignment === "alternating" && index % 2 === 1);

  const roundedHead = progressLineCap === "round";

  return (
    <MotionConfig reducedMotion="user">
    <div
      className={cn(
        "relative w-full overflow-x-clip",
        darkMode ? "bg-background text-foreground" : "",
        className
      )}
    >
     
      {(title || subtitle) && (
        <div className="text-center py-16 px-4">
          {title && (
            <h2 className="text-3xl md:text-5xl font-bold mb-4">{title}</h2>
          )}
          {subtitle && (
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>
      )}

      <div
        className={cn(
          "max-w-7xl mx-auto px-4 pb-24",
          !title && !subtitle && "pt-8" // respiro abaixo do SectionHeader
        )}
      ></div>

      <div className="max-w-7xl mx-auto px-4 pb-24">
        {/* Alvo do scroll: precisa ser "relative" para os filhos absolutos
            e para o offsetTop dos itens ser calculado a partir dele. */}
        <div ref={timelineRef} className="relative">
          {/* Linha de fundo — esquerda no mobile, centro no desktop */}
          <div
            aria-hidden
            className={cn(
              "absolute top-0 bottom-0 left-4 lg:left-1/2 -translate-x-1/2",
              lineColor
            )}
            style={connectorStyleProps}
          />

          {progressIndicator && (
            <>
              {/* Linha de progresso */}
              <motion.div
                aria-hidden
                className="absolute top-0 left-4 lg:left-1/2 -translate-x-1/2"
                style={{
                  height: progressHeight,
                  width: progressLineWidth,
                  borderRadius: roundedHead ? 9999 : 0,
                  background:
                    "linear-gradient(to bottom, #22d3ee, #6366f1, #a855f7)",
                  boxShadow:
                    "0 0 15px rgba(99,102,241,0.5), 0 0 25px rgba(168,85,247,0.3)",
                }}
              />
              {/* Brilho na ponta da linha */}
              <div
                aria-hidden
                className="absolute top-0 bottom-0 left-4 lg:left-1/2 w-0 pointer-events-none"
              >
                <motion.div
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ top: progressHeight }}
                >
                  <motion.div
                    className="w-5 h-5 rounded-full"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(168,85,247,0.8) 0%, rgba(99,102,241,0.5) 40%, rgba(34,211,238,0) 70%)",
                      boxShadow:
                        "0 0 15px 4px rgba(168,85,247,0.6), 0 0 25px 8px rgba(99,102,241,0.4)",
                    }}
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  />
                </motion.div>
              </div>
            </>
          )}

          {/* Itens */}
          {events.map((event, index) => {            
            const active = index <= activeIndex;
            const isLast = index === events.length - 1;

            return (
              <div
                key={event.id || index}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                className={cn(
                  "relative flex items-center py-4 pl-10 lg:pl-0",
                  isLast ? "mb-0" : "mb-12 lg:mb-16"
                )}
              >
                {/* Ponto na linha */}
                <div className="absolute top-1/2 left-4 lg:left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                  <motion.div
                    className={cn(
                      "w-6 h-6 rounded-full border-4 bg-background transition-colors duration-300",
                      active ? "border-primary" : "border-muted-foreground/30"
                    )}
                    animate={active ? { scale: [1, 1.3, 1] } : { scale: 1 }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                  />
                </div>

                {/* Wrapper do parallax (só aplica y se parallaxIntensity > 0) */}
                <motion.div
                  className={cn(
                    "relative z-10 w-full lg:w-[calc(50%-40px)]",
                    isRight(index) ? "lg:ml-auto" : "lg:mr-auto"
                  )}
                  style={parallaxIntensity > 0 ? { y: parallaxY } : undefined}
                >
                  {/* Wrapper do reveal */}
                  <ScrollReveal
                    revealAnimation={revealAnimation}
                    slideFrom={isRight(index) ? 60 : -60}
                  >
                    <Card
                      className={cn(
                        "rounded-lg transition-all duration-300",
                        VARIANT_CLASSES[cardVariant],
                        EFFECT_CLASSES[cardEffect]
                      )}
                    >
                      <CardContent className="p-6 bg-bg-800 rounded-2xl animate-fade-in">
                        {dateFormat === "badge" ? (
                          <div className="flex items-center mb-2">
                            <span className="flex items-center [&>svg]:!text-white">
                              {event.icon || <Calendar className="h-4 w-4 mr-2" />}
                            </span>
                            <span
                              className="text-sm font-bold text-white"
                              style={event.color ? { color: event.color } : undefined}
                            >
                              {event.year}
                            </span>
                          </div>
                        ) : (
                          <p
                            className="text-lg font-bold text-white mb-2"
                            style={event.color ? { color: event.color } : undefined}
                          >
                            {event.year}
                          </p>
                        )}
                        <h3 className="text-xl font-bold text-white mb-1">{event.title}</h3>
                        {event.subtitle && (
                          <p className="text-muted-foreground font-medium mb-2">
                            {event.subtitle}
                          </p>
                        )}
                        <p className="text-muted-foreground">
                          {event.description}
                        </p>
                      </CardContent>
                    </Card>
                  </ScrollReveal>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
    </MotionConfig>
  );
};
