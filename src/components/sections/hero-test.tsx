"use client";

import { ArrowRight, Download } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";
import { AnimatedBorderButton } from "../animatedBorderButton";
import { socialMedia } from "@/app/data";
import Image from "next/image";
import ProfilePic from "../../../public/assets/img/profile.jpeg";
import { clashDisplay } from "@/lib/fonts";
import { useMemo, useState } from "react";
import { CvDownloadDialog } from "../cv-download-dialog";

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function generateDots(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${(seededRandom(i * 7 + 1) * 100).toFixed(2)}%`,
    top: `${(seededRandom(i * 13 + 2) * 100).toFixed(2)}%`,
    duration: `${(15 + seededRandom(i * 3 + 3) * 20).toFixed(2)}s`,
    delay: `${(seededRandom(i * 5 + 4) * 5).toFixed(2)}s`,
  }));
}

export const HeroTest = () => {
  const [cvDialogOpen, setCvDialogOpen] = useState(false);
  const dots = useMemo(() => generateDots(30), []);
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Green dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-1">
        {dots.map((dot) => (
          <div
            key={dot.id}
            className="absolute w-1.5 h-1.5 rounded-full opacity-60"
            style={{
              backgroundColor: "#20B2A6",
              left: dot.left,
              top: dot.top,
              animation: `slow-drift ${dot.duration} ease-in-out infinite`,
              animationDelay: dot.delay,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in animation-delay-100">
              <span className="inline-flex items-center gap-2 py-2 px-4 rounded-full glass text-sm text-primary">
                <span className="w-2 h-2 bg-sky-500 rounded-full animate-pulse" />
                Fullstack Developer | Java & React
              </span>
            </div>

            <div className="space-y-4 ">
              <h1
                className={`${clashDisplay.className} text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-delay-300`}
              >
                Cafting{" "}
                <span className="text-purple-500 glow-text">scalable</span>
                <br />
                and reliable web
                <br />
                <span className="font-serif italic font-normal text-white">
                  solutions
                </span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg animate-fade-in animation-delay-800">
                Hi, I&apos;m Tiago Alves — a Fullstack Developer with a strong
                focus on backend development using Java and Spring Boot. I build
                scalable systems, robust APIs, and modern web applications.
              </p>
            </div>
            {/* CTAs */}
            <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-300">
              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                <Link href="/#contact">
                  <Button className="h-11 px-4 md:px-8 md:py-7 text-sm md:text-base font-medium bg-purple-500 rounded-full text-white shadow-[0_4px_14px_0_rgb(0,118,255,39%)] hover:shadow-[0_6px_20px_rgba(0,118,255,23%)] hover:bg-purple-400 transition-all duration-300 hover:-translate-y-0.5 ease-linear whitespace-nowrap">
                    Contact me
                    <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                  </Button>
                </Link>

                <AnimatedBorderButton onClick={() => setCvDialogOpen(true)}>
                  <Download className="w-4 h-4 md:w-5 md:h-5" />
                  Download CV
                </AnimatedBorderButton>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-4 animate-fade-in animation-delay-400">
                <span className="text-sm text-muted-foreground">
                  Follow me:
                </span>

                {socialMedia.map((social) => (
                  <a
                    key={social.id}
                    href={social.link}
                    className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
          {/* Right Column */}
          <div className="hidden md:block relatice animate-fade-in animation-delay-300">
            {/* Profile Image */}
            <div className="relative max-w-md mx-auto">
              <div
                className="absolute inset-0 
              rounded-3xl bg-gradient-to-br 
              from-primary/30 via-transparent 
              to-primary/10 blur-2xl animate-pulse"
              />
              <div className="relative glass rounded-3xl p-2 glow-border">
                <Image
                  src={ProfilePic}
                  alt="Tiago Alves"
                  className="w-full aspect-[4/5] object-cover rounded-2xl"
                  width={0}
                  height={0}
                />

                {/* Floating Badge */}
                <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse" />
                    <span className="text-sm font-medium">
                      Available for work
                    </span>
                  </div>
                </div>
                {/* Stats Badge */}
                <div className="absolute -top-4 -left-4 glass rounded-xl px-4 py-3 animate-float animation-delay-500">
                  <div className="text-2xl font-bold text-primary">3+</div>
                  <div className="text-xs text-muted-foreground">
                    Years Exp.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <CvDownloadDialog open={cvDialogOpen} onOpenChange={setCvDialogOpen} />
    </section>
  );
};
