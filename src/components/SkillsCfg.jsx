import { skillGroups } from "@/data/PortfolioData";

export default function SkillsCfg() {
  return (
    <div className="p-6 sm:p-8">
      <section aria-labelledby="skill-groups" className="space-y-4">
        <h3 id="skill-groups" className="font-pixel text-xl">
          [groups]
        </h3>
        {Object.entries(skillGroups).map(([group, items]) => (
          <div key={group}>
            <h4 className="font-mono text-sm text-[#6B4300]">{group} =</h4>
            <ul className="mt-1 flex flex-wrap gap-2">
              {items.map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </div>
  );
}
