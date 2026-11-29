import { experienceData, careerFooter } from "@/data/PortfolioData";

export default function CareerLog() {
  return (
    <div className="h-full bg-[#101418] p-6 font-mono text-base leading-relaxed sm:text-[15px] text-[#D7DEE5] sm:p-8">
      <ol className="space-y-6">
        {Object.entries(experienceData).map(([key, job]) => (
          <li key={key}>
            <p className="text-[#FFB000]">[{job.year}]</p>
            <h3 className="font-semibold text-white">
              {job.title} <span className="font-normal text-[#9FB3C8]">@ {job.company}</span>
            </h3>
            <ul className="mt-2 space-y-1">
              {job.desc.map((line) => (
                <li key={line} className="flex gap-2">
                  <span className="text-[#7CFC9A]" aria-hidden="true">
                    ›
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-[#7CFC9A]">
        {careerFooter}
        <span className="cursor" aria-hidden="true">
          _
        </span>
      </p>
    </div>
  );
}
