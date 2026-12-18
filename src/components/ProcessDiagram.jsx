import React from "react";
import { PROCESS_STEPS } from "../data/content";
import { StepIcon } from "./Icons";

export function ProcessDiagram() {
  return (
    <div className="diagram-shell" aria-label="Four-stage Tyne Desk session process diagram">
      <div className="diagram-header">
        <span className="diagram-pill">Session workflow · ~5 minutes end to end</span>
        <span className="diagram-legend">
          <span className="legend-dot legend-dot--green" aria-hidden="true" />
          Teacher approval sits between every AI draft and the student
        </span>
      </div>

      {/* Desktop directional connector rail */}
      <div className="diagram-rail" aria-hidden="true">
        <svg viewBox="0 0 960 28" fill="none" preserveAspectRatio="none" className="diagram-rail__svg">
          <line x1="115" y1="14" x2="845" y2="14" stroke="#99BBB4" strokeWidth="2.5" strokeDasharray="6 6" />
          <circle cx="115" cy="14" r="6" fill="#1F6B5A" />
          <path d="M350 7L360 14L350 21" stroke="#1F6B5A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="360" cy="14" r="6" fill="#1F6B5A" />
          <path d="M590 7L600 14L590 21" stroke="#1F6B5A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="600" cy="14" r="6" fill="#1F6B5A" />
          <path d="M835 7L845 14L835 21" stroke="#1F6B5A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="845" cy="14" r="6" fill="#1F6B5A" />
        </svg>
      </div>

      <ol className="diagram-grid">
        {PROCESS_STEPS.map((item, idx) => (
          <li key={item.step} className="diagram-step">
            <div className="diagram-step__head">
              <span className="icon-badge">
                <StepIcon index={idx} />
              </span>
              <div className="diagram-step__tags">
                <span className="step-num">Step {item.step}</span>
                <span className="step-actor">{item.actor}</span>
              </div>
            </div>
            <h3 className="diagram-step__title">{item.title}</h3>
            <p className="diagram-step__meta">{item.meta}</p>
            <p className="diagram-step__summary">{item.summary}</p>
            <p className="diagram-step__detail">{item.detail}</p>
            {idx < PROCESS_STEPS.length - 1 && (
              <div className="diagram-mobile-arrow" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M10 4V15M5.5 11L10 15.5L14.5 11" stroke="#1F6B5A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            )}
          </li>
        ))}
      </ol>

      <div className="diagram-loop" aria-hidden="false">
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M16 10A6 6 0 1 1 14.2 5.7M14.5 3V6H11.5"
            stroke="#1F6B5A"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>
          <strong>Repeatable at the student’s pace:</strong> students can try the same scenario again straight away, or step up when they feel ready.
        </span>
      </div>
    </div>
  );
}
