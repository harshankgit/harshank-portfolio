import Image from "next/image";
import { projectMedia } from "@/data/profile";

type Props = {
  name: string;
  stack: readonly string[];
  index: number;
};

/** "Auction Marketplace" -> "AM"; single-word names use their first two letters. */
function initials(name: string) {
  const words = name.split(/\s+/).filter((word) => /^[A-Za-z]/.test(word));
  if (words.length >= 2) return (words[0][0] + words[1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

/** Deterministic accent pairs so each generated cover looks distinct. */
const GRADIENTS = [
  "from-[#1e3a6b] via-[#132442] to-[#0b1222]",
  "from-[#15405c] via-[#102a3f] to-[#0a1420]",
  "from-[#2a2f6b] via-[#1a1d42] to-[#0d0f22]",
  "from-[#0f4553] via-[#0c2f3b] to-[#08171f]",
  "from-[#3b2a63] via-[#241a3d] to-[#100c1d]",
];

/**
 * Project artwork.
 *
 * Deployed work gets its real screenshot. The client projects are private
 * products under NDA, so rather than invent a fake interface for them this
 * renders a typographic cover built from the project's own initials and
 * stack — honest about the fact that there is no public screenshot to show.
 */
export default function ProjectCover({ name, stack, index }: Props) {
  const media = projectMedia[name];

  if (media) {
    return (
      <div className="overflow-hidden rounded-md border border-line bg-ink">
        <Image
          src={media.src}
          width={media.width}
          height={media.height}
          alt={media.alt}
          sizes="(min-width: 640px) 640px, 92vw"
          className="h-auto w-full"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`relative flex h-36 items-center gap-4 overflow-hidden rounded-md border border-line bg-gradient-to-br px-5 sm:h-40 sm:px-6 ${
        GRADIENTS[index % GRADIENTS.length]
      }`}
    >
      {/* Faint grid, so the panel reads as a surface rather than a flat block. */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgb(255 255 255 / 0.5) 1px, transparent 1px), linear-gradient(to bottom, rgb(255 255 255 / 0.5) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <span className="relative font-mono text-4xl font-semibold tracking-tight text-white/90 sm:text-5xl">
        {initials(name)}
      </span>
      <div className="relative flex min-w-0 flex-wrap gap-1.5">
        {stack.slice(0, 4).map((tech) => (
          <span
            key={tech}
            className="rounded border border-white/15 bg-black/25 px-2 py-0.5 font-mono text-[0.6875rem] text-white/80"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
