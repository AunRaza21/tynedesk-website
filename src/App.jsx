import React, { useState } from "react";
import {
  CONCERN_MOMENTS,
  DIFFERENTIATORS,
  NAV_LINKS,
  PILOT_STEPS,
  PRINCIPLES,
  SAFETY_DO,
  SAFETY_NEVER,
  SCENARIOS,
  TEAM
} from "./data/content";
import { BlockIcon, BrandMark, CheckIcon, FeatureIcon, ShieldIcon } from "./components/Icons";
import { HeroPreview } from "./components/HeroPreview";
import { ProcessDiagram } from "./components/ProcessDiagram";
import { FaqAccordion } from "./components/FaqAccordion";
import { DemoModal } from "./components/DemoModal";

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalSource, setModalSource] = useState("Book a demo");
  const [menuOpen, setMenuOpen] = useState(false);

  function openDemo(source = "Book a demo") {
    setModalSource(source);
    setModalOpen(true);
    setMenuOpen(false);
  }

  return (
    <div className="page">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      {/* 1. Sticky Navbar */}
      <header className="navbar">
        <div className="container navbar__inner">
          <a href="#top" className="brand" aria-label="Tyne Desk home">
            <BrandMark size={34} />
            <span className="brand__name">Tyne Desk</span>
          </a>

          <nav className="nav-links" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="navbar__actions">
            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={() => openDemo("Book a demo")}
            >
              Book a demo
            </button>
            <button
              type="button"
              className="menu-toggle"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className="menu-toggle__bar" />
              <span className="menu-toggle__bar" />
              <span className="menu-toggle__bar" />
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="mobile-menu" aria-label="Mobile navigation">
            <div className="container mobile-menu__inner">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="mobile-menu__link"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => openDemo("Book a demo")}
              >
                Book a demo
              </button>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content">
        {/* 2. Hero */}
        <section id="top" className="hero">
          <div className="container hero__grid">
            <div className="hero__copy">
              <span className="eyebrow">For schools &amp; inclusion teams</span>
              <h1 className="hero__title">Practise the conversations that matter.</h1>
              <p className="hero__lead">
                Tyne Desk gives neurodivergent students a safe place to rehearse everyday
                conversations — like asking for help, joining a group or ordering lunch — with
                clear, kind feedback that their teacher approves.
              </p>

              <div className="hero__cta">
                <button
                  type="button"
                  className="btn btn--primary btn--lg"
                  onClick={() => openDemo("Book a demo")}
                >
                  Book a demo
                </button>
                <a href="#how-it-works" className="btn btn--secondary btn--lg">
                  See how it works
                </a>
              </div>

              <p className="hero__trust">
                Built by a doctor. Designed with neurodivergent young people. Reviewed by teachers.
              </p>
            </div>

            <div className="hero__visual">
              <HeroPreview />
            </div>
          </div>
        </section>

        {/* 3. The Concern */}
        <section className="section section--white">
          <div className="container">
            <div className="section-head section-head--narrow">
              <span className="eyebrow">The concern</span>
              <h2 className="section-title">The hardest part of school isn’t always the work.</h2>
              <p className="section-lead">
                For many students, the difficult moments are the everyday ones: putting a hand up to
                say “I don’t understand”, joining a conversation at break, or saying no to a friend.
                These moments are rarely taught, and real life gives no chance to practise them
                without the pressure of getting it wrong.
              </p>
              <p className="section-highlight">
                Tyne Desk gives students that chance: private, repeatable practice, at their own
                pace.
              </p>
            </div>

            <div className="concern-grid">
              {CONCERN_MOMENTS.map((moment) => (
                <article key={moment.title} className="concern-card">
                  <span className="concern-card__tag">{moment.title}</span>
                  <p className="concern-card__quote">{moment.quote}</p>
                  <p className="concern-card__note">{moment.note}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. How It Works + Process Diagram */}
        <section id="how-it-works" className="section">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">How it works</span>
              <h2 className="section-title">One short conversation. Real progress.</h2>
              <p className="section-lead">
                A Tyne Desk session takes about five minutes. Before starting, the student sees who
                they will talk to, what the goal is in simple words, and how long it will take — and
                every single piece of feedback is approved by their teacher.
              </p>
            </div>

            <ProcessDiagram />

            <div className="scenarios-block">
              <div className="scenarios-block__head">
                <span className="eyebrow">Everyday scenarios</span>
                <h3 className="subsection-title">Practice built around real school and community life</h3>
              </div>

              <div className="scenarios-grid">
                {SCENARIOS.map((group) => (
                  <div key={group.category} className="scenario-card">
                    <h4 className="scenario-card__title">{group.category}</h4>
                    <ul className="scenario-list">
                      {group.items.map((item) => (
                        <li key={item}>
                          <span className="list-check" aria-hidden="true">
                            <CheckIcon size={15} />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <p className="scenarios-note">
                <strong>For older students:</strong> work-readiness scenarios including job
                interviews, a first day at work, and calling in sick.
              </p>
            </div>
          </div>
        </section>

        {/* 5. For Schools / What Makes Tyne Desk Different */}
        <section id="for-schools" className="section section--white">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">For schools</span>
              <h2 className="section-title">Inclusion you can see working.</h2>
              <p className="section-lead">
                Schools already work hard to include students of determination and students with
                SEND. Tyne Desk adds something that is hard to provide in a busy school day:
                regular, one-to-one practice of everyday communication, with progress your inclusion
                team can track.
              </p>
            </div>

            <div className="diff-grid">
              {DIFFERENTIATORS.map((item) => (
                <article key={item.id} className="diff-card">
                  <span className="icon-badge">
                    <FeatureIcon id={item.id} />
                  </span>
                  <h3 className="diff-card__title">{item.title}</h3>
                  <p className="diff-card__body">{item.body}</p>
                </article>
              ))}
            </div>

            <div className="who-banner">
              <div>
                <span className="eyebrow">Who it’s for</span>
                <p className="who-banner__text">
                  Autistic and ADHD students, students of determination, and any student who finds
                  everyday conversation hard or stressful. <strong>No diagnosis is needed</strong>{" "}
                  to take part, and students never have to share one.
                </p>
              </div>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => openDemo("For schools enquiry")}
              >
                Book a demo
              </button>
            </div>
          </div>
        </section>

        {/* 6. Safety & Privacy */}
        <section id="safety" className="section">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Safety &amp; privacy</span>
              <h2 className="section-title">Safe by design. Built to protect students first.</h2>
              <p className="section-lead">
                We design every feature around one clear rule: measure what was said, and what
                students and teachers choose to tell us. Nothing else.
              </p>
            </div>

            <div className="safety-grid">
              <div className="safety-card safety-card--do">
                <div className="safety-card__head">
                  <span className="icon-badge">
                    <ShieldIcon size={20} />
                  </span>
                  <div>
                    <span className="eyebrow">Our commitments</span>
                    <h3 className="safety-card__title">What we do</h3>
                  </div>
                </div>
                <ul className="safety-list">
                  {SAFETY_DO.map((item) => (
                    <li key={item.title}>
                      <span className="list-check" aria-hidden="true">
                        <CheckIcon size={16} />
                      </span>
                      <div>
                        <strong>{item.title}.</strong> {item.body}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="safety-card safety-card--never">
                <div className="safety-card__head">
                  <span className="icon-badge icon-badge--muted">
                    <BlockIcon size={20} />
                  </span>
                  <div>
                    <span className="eyebrow eyebrow--muted">Hard boundaries</span>
                    <h3 className="safety-card__title">What we never do</h3>
                  </div>
                </div>
                <ul className="safety-list safety-list--never">
                  {SAFETY_NEVER.map((line) => (
                    <li key={line}>
                      <span className="list-block" aria-hidden="true">
                        <BlockIcon size={16} />
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <div className="dpa-box">
                  <h4>For your data protection lead</h4>
                  <p>
                    We provide a data processing agreement, a clear breakdown of what data is
                    collected and why, and support for your school’s data protection assessment.
                  </p>
                  <button
                    type="button"
                    className="btn btn--secondary btn--sm"
                    onClick={() => openDemo("Data protection pack")}
                  >
                    Request our data protection pack
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. School Pilot, About & Workplaces */}
        <section id="about" className="section section--white">
          <div className="container">
            {/* Pilot */}
            <div className="pilot-panel">
              <div className="pilot-panel__head">
                <div>
                  <span className="eyebrow">School pilot</span>
                  <h2 className="section-title">Now inviting pilot schools.</h2>
                  <p className="section-lead">
                    We are working with a small number of schools to shape Tyne Desk with their
                    students and staff. Pilot schools help guide the product and get early access.
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => openDemo("School pilot")}
                >
                  Talk to us about a pilot
                </button>
              </div>

              <ol className="pilot-steps">
                {PILOT_STEPS.map((step) => (
                  <li key={step.num} className="pilot-step">
                    <span className="pilot-step__num" aria-hidden="true">
                      {step.num}
                    </span>
                    <h3 className="pilot-step__title">{step.title}</h3>
                    <p className="pilot-step__body">{step.body}</p>
                  </li>
                ))}
              </ol>
            </div>

            {/* About */}
            <div className="about-block">
              <div className="section-head">
                <span className="eyebrow">About Tyne Desk</span>
                <h2 className="section-title">Why we built Tyne Desk.</h2>
                <p className="section-lead">
                  Every young person deserves the chance to practise the conversations that shape
                  their day: in class, with friends, and out in the world. We build tools that help
                  neurodivergent students communicate with confidence, in their own way, without
                  asking them to hide who they are.
                </p>
              </div>

              <div className="principles-grid">
                {PRINCIPLES.map((p) => (
                  <div key={p.title} className="principle-card">
                    <h3>{p.title}</h3>
                    <p>{p.body}</p>
                  </div>
                ))}
              </div>

              <div className="team-grid">
                {TEAM.map((member) => (
                  <article key={member.name} className="team-card">
                    <div className="team-avatar" aria-hidden="true">
                      {member.initials}
                    </div>
                    <div>
                      <h3 className="team-card__name">{member.name}</h3>
                      <p className="team-card__role">{member.role}</p>
                      <p className="team-card__bio">{member.bio}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Workplaces coming soon */}
            <div className="workplaces-callout">
              <div>
                <span className="eyebrow">Coming soon</span>
                <h3 className="workplaces-callout__title">Tyne Desk for workplaces is coming.</h3>
                <p className="workplaces-callout__body">
                  Autistic and ADHD adults bring real strengths to work, yet unclear emails,
                  meetings and unwritten rules can make the day harder than it needs to be. We are
                  building workplace conversation practice and message support for any employee who
                  wants it — with no need to share a diagnosis.
                </p>
              </div>
              <button
                type="button"
                className="btn btn--secondary"
                onClick={() => openDemo("Tyne Desk for workplaces")}
              >
                Register your interest
              </button>
            </div>
          </div>
        </section>

        {/* 8. FAQs */}
        <section id="faq" className="section">
          <div className="container container--narrow">
            <div className="section-head">
              <span className="eyebrow">Questions &amp; answers</span>
              <h2 className="section-title">Frequently asked questions</h2>
              <p className="section-lead">
                Straight answers for head teachers, inclusion leads, safeguarding teams and parents.
              </p>
            </div>

            <FaqAccordion />
          </div>
        </section>

        {/* Closing CTA Band */}
        <section className="cta-band">
          <div className="container cta-band__inner">
            <span className="eyebrow eyebrow--light">20-minute walkthrough</span>
            <h2 className="cta-band__title">See Tyne Desk in action.</h2>
            <p className="cta-band__lead">
              Book a 20-minute demo. We’ll show you a practice session from start to finish, walk
              through the teacher review, and answer your questions.
            </p>
            <button
              type="button"
              className="btn btn--light btn--lg"
              onClick={() => openDemo("Book a demo")}
            >
              Book a demo
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer__inner">
          <div className="footer__brand">
            <div className="brand">
              <BrandMark size={30} />
              <span className="brand__name">Tyne Desk</span>
            </div>
            <p className="footer__tagline">
              Everyday conversation practice for neurodivergent students.
            </p>
          </div>

          <nav className="footer__links" aria-label="Footer">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
            <button
              type="button"
              className="footer__link-btn"
              onClick={() => openDemo("Book a demo")}
            >
              Book a demo
            </button>
          </nav>

          <p className="footer__copy">© 2026 Tyne Desk</p>
        </div>
      </footer>

      <DemoModal
        isOpen={modalOpen}
        sourceLabel={modalSource}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
