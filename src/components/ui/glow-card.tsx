"use client";

import React from "react";
import { useMotionTemplate, useMotionValue, motion } from "motion/react";
import { cn } from "@/lib/utils";

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Mesmo efeito do Input do formulário de contato: brilho azul na borda
 * que segue o mouse. O wrapper tem 2px de padding com o gradiente de fundo;
 * o conteúdo, com fundo sólido, cobre tudo menos essa borda.
 */
export const GlowCard = ({ children, className, style }: GlowCardProps) => {
  const radius = 100; // mesmo raio do Input
  const [visible, setVisible] = React.useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const { currentTarget, clientX, clientY } = e;
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const background = useMotionTemplate`
    radial-gradient(
      ${visible ? radius + "px" : "0px"} circle at ${mouseX}px ${mouseY}px,
      #3b82f6,
      transparent 80%
    )
  `;

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      className={cn("rounded-2xl p-[2px] transition duration-300", className)}
      style={{ background, ...style }}
    >
      <div className="h-full rounded-[calc(1rem-2px)] bg-bg-800 p-6">
        {children}
      </div>
    </motion.div>
  );
};
