import { useEffect } from "react";
import PageHeader from "../components/PageHeader.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import FocusAreaRow from "../components/FocusAreaRow.jsx";
import EnquiryForm from "../components/EnquiryForm.jsx";
import TextLink from "../components/TextLink.jsx";
import Reveal from "../components/Reveal.jsx";
import { site } from "../data/siteData.js";
import {
  getInvolvedIntro,
  waysHeading,
  ways,
  formHeading,
  interestOptions,
} from "../data/getInvolvedData.js";
import "../styles/GetInvolved.css";

export default function GetInvolved() {
  useEffect(() => {
    document.title = `Get involved | ${site.name}`;
  }, []);

  return (
    <>
      <PageHeader {...getInvolvedIntro} />

      <section className="gi-section">
        <div className="container gi-layout">
          {/* Ways to take part + where to find us */}
          <div>
            <Reveal>
              <SectionHeading
                eyebrow={waysHeading.eyebrow}
                title={waysHeading.title}
              />
            </Reveal>
            <div className="gi-ways">
              {ways.map((way, index) => (
                <Reveal key={way.number} delay={index * 0.08}>
                  <FocusAreaRow {...way} />
                </Reveal>
              ))}
            </div>
          </div>

          {/* Form */}
          <Reveal delay={0.1} className="gi-form-panel">
            <SectionHeading
              eyebrow={formHeading.eyebrow}
              title={formHeading.title}
              as="h2"
            />
            <div className="gi-form-panel__form">
              <EnquiryForm interestOptions={interestOptions} />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
