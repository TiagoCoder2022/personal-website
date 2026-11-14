import { highlights } from "@/app/data";
import SectionHeader from "../section-header";
import { GlowCard } from "../ui/glow-card";

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">      
      <SectionHeader
        title="About Me"
        highlightedWord="Me"
        description="A little bit about my journey and skills as a web developer."
      />
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Right Column */}
          <div className="space-y-8">
            <h2 className="text-4xl tracking-tighter text-center font-medium">
              Passionate Web Developer
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I&apos;m a Fullstack Developer with over 2 years of professional experience building and maintaining web applications in production environments.
              </p>
              <p>
                I work across the stack using Java, Spring Boot, React, and TypeScript, developing scalable backend services and modern frontend interfaces. My experience includes working on systems used by thousands of users, focusing on performance, reliability, and clean code.
              </p>
              <p>
                I enjoy building end-to-end solutions and continuously improving my skills in software architecture, system design, and best development practices.
              </p>            
            </div>
            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-base font-medium italic text-foreground">
              &quot;My mission is to build web applications that are not only functional, but also reliable, scalable, and enjoyable to use — for both users and developers.&quot;
              </p>
            </div>
          </div>
          {/* Left Column */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <GlowCard
                key={idx}
                className="animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-bg-600 flex items-center justify-center mb-4">
                  <item.icon />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </GlowCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
