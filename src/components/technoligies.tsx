import Image from "next/image";
import TailwindIcon from "../../public/assets/svgs/Tailwind-Logo.svg";
import ReactIcon from "../../public/assets/svgs/react-logo.svg";
import TypescriptIcon from "../../public/assets/svgs/TS-Logo.svg";
import FigmaIcon from "../../public/assets/svgs/figma-logo.svg";
import VercelIcon from "../../public/assets/svgs/Vercel-Logo.svg";
import ClaudeIcon from "../../public/assets/svgs/claude-color.svg";
import DockerIcon from "../../public/assets/svgs/docker.svg";
import JavaIcon from "../../public/assets/svgs/java-icon.svg";
import NodeIcon from "../../public/assets/svgs/nodejs-icon.svg";
import PostgresIcon from "../../public/assets/svgs/PostgresSQL.svg";

export const logos = [
  { src: ReactIcon, alt: "React Logo", name: "React", width: 30, height: 30 },
  {
    src: VercelIcon,
    alt: "Vercel Logo",
    name: "Next.js",
    width: 30,
    height: 30,
  },
  {
    src: TypescriptIcon,
    alt: "TypeScript Logo",
    name: "TypeScript",
    width: 30,
    height: 30,
  },
  {
    src: TailwindIcon,
    alt: "Tailwind CSS Logo",
    name: "Tailwind CSS",
    width: 30,
    height: 30,
  },
  { src: FigmaIcon, alt: "Figma Logo", name: "Figma", width: 23, height: 23 },
  {
    src: DockerIcon,
    alt: "Docker Logo",
    name: "Docker",
    width: 30,
    height: 30,
  },
  {
    src: ClaudeIcon,
    alt: "Claude Logo",
    name: "Claude Code",
    width: 30,
    height: 30,
  },
  { src: JavaIcon, alt: "Java Logo", name: "Java", width: 40, height: 40 },
  { src: NodeIcon, alt: "Node Logo", name: "Node.js", width: 30, height: 30 },
  {
    src: PostgresIcon,
    alt: "Postgres Logo",
    name: "PostgresSQL",
    width: 40,
    height: 40,
  },
];

interface LogoProps {
  src: string | string[];
  alt: string | string[];
  name: string;
  width?: number | number[];
  height?: number | number[];
}

const Logo = ({ src, alt, name, width = 30, height = 30 }: LogoProps) => (
  <div className="flex items-center gap-2 self-center lg:items-center lg:gap-2">
    {Array.isArray(src) ? (
      <div className="flex items-center gap-2">
        <div className="flex w-[60px] items-center justify-center">
          <Image
            src={src[0]}
            alt={Array.isArray(alt) ? alt[0] : alt}
            width={Array.isArray(width) ? width[0] : width}
            height={Array.isArray(height) ? height[0] : height}
            className="scale-150 invert [&>path]:fill-white"
          />
        </div>
        <Image
          src={src[1]}
          alt={Array.isArray(alt) ? alt[1] : alt}
          width={Array.isArray(width) ? width[1] : width}
          height={Array.isArray(height) ? height[1] : height}
        />
      </div>
    ) : (
      <div className="flex w-[60px] items-center justify-center">
        <Image
          src={src}
          alt={alt as string}
          width={width as number}
          height={height as number}
        />
      </div>
    )}
    {name && <div className="text-sm font-semibold lg:text-base">{name}</div>}
  </div>
);

export const LogoList = ({ startIndex = 0 }: { startIndex?: number }) => (
  <div className="flex items-center">
    {Array.from({ length: 2 }, (_, i) =>
      logos.map((logo, index) => (
        <div
          key={`logo-${startIndex}-${i}-${index}`}
          className="inline-flex items-center px-6"
        >
          <Logo {...logo} />
        </div>
      )),
    ).flat()}
  </div>
);

export default function Technologies() {
  return (
    <div className="lg:mt-22 relative z-10 mx-auto mb-[-75px] mt-[50px] flex flex-col gap-3 lg:mb-0 lg:max-w-[1080px] lg:gap-6 pb-20">
      <h2 className="mx-auto mb-3 w-full px-8 text-center text-text-secondary text-sm lg:mb-0 lg:max-w-none lg:px-0 lg:text-base">
        Main used technologies
      </h2>

      <div
        className="relative flex w-full overflow-hidden text-text-primary border-y border-bg-700 py-sm"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 15%, black 85%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 15%, black 85%, transparent 100%)",
        }}
      >
        <div className="flex animate-marquee whitespace-nowrap py-6">
          {Array.from({ length: 2 }, (_, i) => (
            <LogoList key={`list-1-${i}`} startIndex={i} />
          ))}
        </div>
        <div
          className="flex animate-marquee-scroll whitespace-nowrap py-6"
          style={{ animationDelay: "-20s" }}
          aria-hidden="true"
        >
          {Array.from({ length: 2 }, (_, i) => (
            <LogoList key={`list-2-${i}`} startIndex={i + 2} />
          ))}
        </div>
      </div>
    </div>
  );
}
