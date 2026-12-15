import { ButtonHTMLAttributes, ReactNode } from "react";

interface AnimatedBorderButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export const AnimatedBorderButton = ({
  children,
  className = "",
  type = "button",
  ...props
}: AnimatedBorderButtonProps) => {
  return (
    <button
      type={type}
      className={`relative inline-flex items-center justify-center bg-transparent border border-border
      text-foreground hover:border-primary/50 transition-all
      duration-1000 focus:outline-none focus-visible:ring-2
      focus-visible:ring-primary focus-visible:ring-offset-2
      group px-4 py-3 md:px-8 md:py-4 font-medium
      text-sm md:text-base rounded-full overflow-visible
      animated-border cursor-pointer whitespace-nowrap ${className}`}
      {...props}
    >
      {/* Animated SVG Border */}
      <svg
        className="absolute left-0 top-0 w-full h-full pointer-events-none download-cv-border text-purple-500"
        viewBox="0 0 200 60"
        preserveAspectRatio="none"
        style={{ overflow: "visible" }}
        aria-hidden="true"
      >
        <path
          d="M 30,1 A 29,29 0 0 0 1,30 L 1,30 A 29,29 0 0 0 30,59 L 170,59 A 29,29 0 0 0 199,30 L 199,30 A 29,29 0 0 0 170,1 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="400 550"
          strokeDashoffset="400"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animated-border-path"
        />
      </svg>
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
};
