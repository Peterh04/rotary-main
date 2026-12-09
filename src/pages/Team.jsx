import { useEffect, useMemo, useState } from "react";
import PageHeader from "../components/PageHeader.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import TeamMember from "../components/TeamMember.jsx";
import FilterChips from "../components/FilterChips.jsx";
import PresidentsList, { decadeOf } from "../components/PresidentsList.jsx";
import TextLink from "../components/TextLink.jsx";
import Reveal from "../components/Reveal.jsx";
import useScrollToHash from "../hooks/useScrollToHash.js";
import { site } from "../data/siteData.js";
import {
  teamIntro,
  currentTeam,
  pastPresidentsIntro,
  presidents,
} from "../data/teamData.js";
import "../styles/Team.css";

export default function Team() {
  const [decade, setDecade] = useState("All");
  useScrollToHash("start");

  useEffect(() => {
    document.title = `Get to know us | ${site.name}`;
  }, []);

  // Filter buttons: All + every decade that has a president, newest first.
  const decades = useMemo(() => {
    const labels = [...new Set(presidents.map((p) => decadeOf(p.start)))]
      .sort()
      .reverse();
    return ["All", ...labels];
  }, []);

  return (
    <>
      <PageHeader {...teamIntro} />

      {/* Jump links */}
      {/* <div className="container">
        <nav className="team-jump" aria-label="On this page">
          <TextLink href="#current" arrow={false}>
            Current team
          </TextLink>
          <TextLink href="#past" arrow={false}>
            Past presidents
          </TextLink>
        </nav>
      </div> */}

      {/* 1. Current team: photo, name and role, from the leadership down */}
      <section id="current" className="section team-section">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow={currentTeam.eyebrow}
              title={currentTeam.title}
            />
          </Reveal>

          {currentTeam.groups.map((group) => (
            <div key={group.title} className="team-group">
              <Reveal>
                <h3 className="team-group__title">{group.title}</h3>
              </Reveal>
              <div className="team-group__grid">
                {group.members.map((member, index) => (
                  <Reveal key={member.name} delay={(index % 3) * 0.08}>
                    <TeamMember {...member} />
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="container">
        <hr className="team-divider" />
      </div>

      {/* 2. Past presidents: names and years only, newest first */}
      <section id="past" className="section team-section">
        <div className="container">
          <Reveal>
            <SectionHeading
              eyebrow={pastPresidentsIntro.eyebrow}
              title={pastPresidentsIntro.title}
            />
            <p className="team-past__text">{pastPresidentsIntro.text}</p>
          </Reveal>

          <div className="team-past__filters">
            <FilterChips
              label="Show presidents by decade"
              options={decades}
              value={decade}
              onChange={setDecade}
            />
          </div>

          <PresidentsList presidents={presidents} decade={decade} />
        </div>
      </section>
    </>
  );
}
