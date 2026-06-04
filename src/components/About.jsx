import React from 'react';

const EMAIL = 'tanmaysharma231@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/tanmay-sharma-4a21b017a/';
const GITHUB_MODEL = 'https://github.com/tanmaysharma231/Financial_projection_modeling_AI_Company';
const SEC_LINK = 'https://github.com/tanmaysharma231/sec-compliance-extractor';

const projects = [
  {
    name: 'SEC Compliance Interpreter',
    tag: 'Regulatory AI',
    desc: 'An AI pipeline that reads raw SEC regulatory PDFs and extracts structured compliance obligations without manual review. Validated against Deloitte and KPMG analyses of the 2023 SEC Cybersecurity Disclosure Rule at 97% coverage on 38 criteria. Built on the insight that extraction is tractable and interpretation is the hard unsolved part.',
  },
  {
    name: 'ProcessGhost',
    tag: 'Multi-Agent / Lyzr',
    desc: 'A six-agent pipeline built on the Lyzr Architect framework that watches someone work and writes the process document including the steps they forgot to mention. Designed for enterprise ops teams that have no time to write what they already know.',
  },
  {
    name: 'Pulse',
    tag: 'Applied AI / FinOps',
    desc: 'This demo. An AI operating-rhythm agent that takes raw revenue and billing data and produces a CEO-ready business-review pulse: what is healthy, what is at risk, and what to chase. Built with the same views a seasoned revenue analyst uses to run a real business review.',
  },
];

export default function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-inner">

        <div className="about-hero">
          <h2 className="about-hero__headline">
            I build applied AI things at the layer where model capabilities turn into something
            people can <em>see, use, and trust.</em>
          </h2>

          <div className="about-body-blocks">
            <p className="about-hero__body">
              My background is a{' '}
              <span className="about-bold">Masters in Computing (AI)</span>
              {' '}from the{' '}
              <span className="about-bold">University of Utah, Salt Lake City</span>
              , but I deliberately took{' '}
              <span className="about-bold">entrepreneurial finance and patent law</span>
              {' '}alongside it, and those two shaped how I think more than most of my CS classes
              did. Finance taught me to read what is happening behind a set of numbers. I built a
              full bottom-up{' '}
              <span className="about-bold">
                <a href={GITHUB_MODEL} className="about-bold-link" target="_blank" rel="noreferrer">
                  5-year financial model
                </a>
              </span>
              {' '}-- revenue tiers, hiring ramps, cap table, debt, depreciation, the whole thing
              -- so I can hold my own on the financial side of a problem, not just the technical one.
            </p>

            <p className="about-hero__body">
              Patent law taught me how legal text works, and that is where the idea that runs
              through everything I do came from: in law, in finance, in regulation, what is written
              is almost never exactly what is meant.
            </p>

            <p className="about-hero__body">
              That gap is what I find most interesting, and it is why AI in these domains pulls me.{' '}
              <span className="about-bold">Extraction is easy now -- interpretation is the hard part.</span>
              {' '}Anyone can pull text out of a document. The hard, unsolved, valuable part is
              understanding what the words require. My{' '}
              <span className="about-bold">
                <a href={SEC_LINK} className="about-bold-link" target="_blank" rel="noreferrer">
                  SEC compliance interpreter
                </a>
              </span>
              {' '}was built on exactly that: it hit 97% coverage against Deloitte and KPMG
              analyses not by reading more text, but by reasoning about what the regulation meant.
            </p>

            <p className="about-hero__body">
              So that is the shape of me. A generalist who is most useful where a problem touches
              code, business, and domain complexity at once, and where figuring out what to build
              matters as much as building it. The technical side was never the whole picture. The
              interesting work is always at the seam.
            </p>
          </div>
        </div>

        <div className="about-projects">
          <div className="about-projects__title">Selected work</div>
          <div className="about-projects__grid">
            {projects.map((p) => (
              <div key={p.name} className="project-card">
                <span className="project-card__tag">{p.tag}</span>
                <h3 className="project-card__name">{p.name}</h3>
                <p className="project-card__desc">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="about-contact">
          <a href={'mailto:' + EMAIL} className="contact-btn">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <rect x="1" y="3" width="12" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.25"/>
              <path d="M1 4.5l6 4 6-4" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round"/>
            </svg>
            {EMAIL}
          </a>
          <a href={LINKEDIN} className="contact-btn contact-btn--accent" target="_blank" rel="noreferrer">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <rect x="1" y="1" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.25"/>
              <path d="M4 6v4M4 4.5v.01" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round"/>
              <path d="M7 10V7.5c0-1 .5-1.5 1.5-1.5S10 6.5 10 7.5V10" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round"/>
            </svg>
            LinkedIn
          </a>
        </div>

      </div>
    </section>
  );
}
