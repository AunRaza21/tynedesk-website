import React from "react";
import { CheckIcon } from "./Icons";

export function HeroPreview() {
  return (
    <aside
      className="preview-card"
      aria-label="Illustrative example of a teacher session review for Student A"
    >
      <div className="preview-card__top">
        <div>
          <span className="preview-card__eyebrow">Session review · Illustration</span>
          <h2 className="preview-card__title">Student A — Asking a teacher for help</h2>
          <p className="preview-card__meta">4m 42s · Voice session · Goal Attainment Scale</p>
        </div>
        <span className="status-pill">
          <CheckIcon size={14} />
          Teacher approved
        </span>
      </div>

      <div className="preview-score">
        <div>
          <span className="preview-score__label">Goal level confirmed</span>
          <strong className="preview-score__value">+1 · Exceeded expected goal</strong>
          <p className="preview-score__note">
            Made a clear request and explained what they had already tried.
          </p>
        </div>
        <div className="preview-scale" aria-label="Goal attainment scale from minus 2 to plus 2, currently at plus 1">
          {["-2", "-1", "0", "+1", "+2"].map((lvl) => (
            <span
              key={lvl}
              className={lvl === "+1" ? "scale-dot scale-dot--active" : "scale-dot"}
            >
              {lvl}
            </span>
          ))}
        </div>
      </div>

      <div className="preview-evidence">
        <span className="preview-section-label">Observable moments in transcript</span>
        <ul className="evidence-list">
          <li>
            <span className="time-chip">00:18</span>
            <div>
              <strong>Clear request</strong>
              <p>“Excuse me Ms Carter, I’m stuck on question three.”</p>
            </div>
          </li>
          <li>
            <span className="time-chip">01:04</span>
            <div>
              <strong>Shared what they tried</strong>
              <p>“I wrote out the first step, then I wasn’t sure what comes next.”</p>
            </div>
          </li>
          <li>
            <span className="time-chip">01:49</span>
            <div>
              <strong>Checked understanding</strong>
              <p>“So I divide both sides first? Thanks, that helps.”</p>
            </div>
          </li>
        </ul>
      </div>

      <div className="preview-feedback">
        <span className="preview-section-label">Approved student feedback (3 lines)</span>
        <p>
          <strong>Well done:</strong> You asked clearly and told Ms Carter what you had already tried.
          <br />
          <strong>Goal:</strong> You met and went beyond today’s goal.
          <br />
          <strong>Next time:</strong> Try asking for help as soon as you feel stuck.
        </p>
      </div>
    </aside>
  );
}
