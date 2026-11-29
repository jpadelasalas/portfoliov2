import Image from "next/image";
import { profile, stats as fallbackStats } from "@/data/PortfolioData";

export default function HelloWorld({ onOpen, stats = fallbackStats }) {
  return (
    <div className="grid gap-8 p-6 sm:p-10 md:grid-cols-[220px_1fr] md:gap-12">
      <div className="relative mx-auto w-44 self-start md:w-full">
        <div className="sunken">
          <Image
            src={profile.photo}
            alt={profile.photoAlt}
            width={440}
            height={440}
            priority
            sizes="(max-width: 760px) 176px, 220px"
            className="block aspect-square w-full object-cover"
          />
        </div>
        <span className="absolute -right-3 -bottom-3 -rotate-6 border-2 border-black bg-[#FFE45C] px-2 font-mono text-sm text-black shadow-[2px_2px_0_#000]">
          {profile.sticker}
        </span>
      </div>

      <div className="min-w-0">
        <h1 className="font-pixel text-3xl leading-tight sm:text-4xl">{profile.name}</h1>
        <p className="mt-1 text-[#404040]">{profile.focus}</p>
        <p className="mt-4 font-mono text-base text-[#0A246A] sm:text-[15px]">
          &gt; {profile.tagline}
          <span className="cursor" aria-hidden="true">
            █
          </span>
        </p>

        <div className="mt-6 max-w-[65ch] space-y-4">
          {profile.bio.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>

        <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="sunken flex flex-col-reverse bg-[#F4F4F4] px-3 py-2">
              <dt className="font-mono text-xs uppercase text-[#404040]">{s.label}</dt>
              <dd className="font-pixel text-2xl">{s.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" className="btn" onClick={() => onOpen("projects")}>
            Open projects
          </button>
          <a className="btn" href={profile.resume} target="_blank" rel="noopener">
            Résumé.pdf
          </a>
        </div>
      </div>
    </div>
  );
}
