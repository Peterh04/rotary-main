import { useMemo } from "react";
import Reveal from "./Reveal.jsx";
import "../styles/PresidentsList.css";

/** Start year -> decade label, e.g. 1994 -> "1990s". */
export const decadeOf = (year) => `${Math.floor(year / 10) * 10}s`;

/**
 * Honour roll of presidents: newest first, grouped by decade. Names and years only (no photos).
 * presidents: [{ number, name, years, start, theme?, tag? }]
 * decade: 'All' or a label like '1990s' to show just that decade.
 * showThemes: also show each year's Rotary theme under the name.
 */
export default function PresidentsList({
  presidents,
  decade = "All",
  showThemes = false,
}) {
  const groups = useMemo(() => {
    const sorted = [...presidents].sort((a, b) => b.start - a.start);
    const map = new Map();
    sorted.forEach((president) => {
      const label = decadeOf(president.start);
      if (!map.has(label)) map.set(label, []);
      map.get(label).push(president);
    });
    return [...map.entries()].map(([label, items]) => ({ label, items }));
  }, [presidents]);

  const visible =
    decade === "All"
      ? groups
      : groups.filter((group) => group.label === decade);

  return (
    <div className="presidents">
      {visible.map((group) => (
        <Reveal key={group.label} className="presidents__group">
          <h3 className="presidents__decade">
            {group.label}
            <span className="presidents__count">
              {group.items.length} presidents
            </span>
          </h3>

          <ol className="presidents__rows">
            {group.items.map((president) => (
              <li
                key={president.number}
                className={`presidents__row ${president.tag === "Current president" ? "is-current" : ""}`.trim()}
              >
                <span className="presidents__years">{president.years}</span>
                <span className="presidents__who">
                  {president.name ? (
                    <span className="presidents__name">{president.name}</span>
                  ) : (
                    <span className="presidents__name presidents__name--unknown">
                      Name to be added
                    </span>
                  )}
                  {showThemes && president.theme && (
                    <span className="presidents__theme">{president.theme}</span>
                  )}
                </span>
                {president.tag && (
                  <span className="presidents__tag">{president.tag}</span>
                )}
                <span className="presidents__number">
                  No. {president.number}
                </span>
              </li>
            ))}
          </ol>
        </Reveal>
      ))}
    </div>
  );
}
