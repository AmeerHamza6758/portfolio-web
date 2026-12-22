import { profile } from "@/data/profile";

export function SkillsMarquee() {
  return (
    <div role="region" aria-label="Technologies I work with" className="border-y border-dark-line bg-dark-bg text-dark-ink">
      <div className="marquee-mask">
        <div className="marquee-track">
          {[false, true].map((isCopy) => (
            <ul key={String(isCopy)} aria-hidden={isCopy} className="flex shrink-0 items-center">
              {profile.tickerItems.map((skill) => (
                <li
                  key={skill}
                  className="flex h-14 shrink-0 items-center gap-7 pr-7 font-display text-[15px] font-semibold whitespace-nowrap"
                >
                  {skill}
                  <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-dark-accent" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
