import {
  INTRODUCTION,
  SKILL_GROUPS,
  TIMELINE,
  type TimelineEntry,
} from "./content";
import { Island } from "./island";
import { LocationMap } from "./location-map/location-map";

function Title() {
  return (
    <h1 className="mo-title">
      <span className="mo-title__aside">I’m</span>
      <span className="mo-title__name">
        <span className="mo-title__bold">Magnus</span>
        <span className="mo-title__thin">Ottosson</span>
      </span>
      <span className="mo-title__aside">
        – Tech lead, architect &amp; creative
      </span>
    </h1>
  );
}

const OPEN_ENDED = "–";

function entryClassName(entry: TimelineEntry) {
  if (entry.isCurrent) return "is-now";
  return entry.dates.endsWith(OPEN_ENDED) ? "is-ongoing" : undefined;
}

function TimelineItem({ entry }: { entry: TimelineEntry }) {
  return (
    <li className={entryClassName(entry)}>
      <span className="mo-timeline__date">{entry.dates}</span>
      <div className="mo-timeline__entry">
        <h3 className="mo-item">{entry.name}</h3>
        <p className="mo-code">{entry.role}</p>
        <p className="mo-timeline__text">{entry.sentence}</p>
      </div>
    </li>
  );
}

function Timeline() {
  return (
    <section className="mo-time" aria-labelledby="timeline-heading">
      <h2 className="mo-heading" id="timeline-heading">
        <b>Twenty years,</b>one line.
      </h2>
      <ol className="mo-timeline">
        {TIMELINE.map((entry) => (
          <TimelineItem key={entry.dates + entry.name} entry={entry} />
        ))}
      </ol>
    </section>
  );
}

function Skills() {
  return (
    <section className="mo-split" aria-labelledby="skills-heading">
      <div>
        <h2 className="mo-heading" id="skills-heading">
          <b>Skills,</b>old and new.
        </h2>
        <div className="mo-agents">
          <h3 className="mo-agents__title">I build with agents, for agents.</h3>
          <p className="mo-agents__text">
            They do most of the typing. I set the plan, the guardrails and the
            bar. What we build is made for both people and agents to ship on.
          </p>
        </div>
      </div>
      <dl className="mo-skills">
        {SKILL_GROUPS.map((group) => (
          <div key={group.name}>
            <dt className="mo-item">{group.name}</dt>
            <dd className="mo-code">{group.skills}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function HomePage() {
  return (
    <div className="mo">
      <div className="mo-glow mo-hero-glow" />
      <div className="mo-wrap" id="top">
        <div className="mo-top mo-label">~/magnusottosson</div>
        <header className="mo-hero">
          <Title />
          <p className="mo-intro">{INTRODUCTION}</p>
          <Island name="icon-row" id="hero-icons" />
        </header>
        <main>
          <Timeline />
          <Skills />
        </main>
      </div>
      <LocationMap />
    </div>
  );
}
