import React from "react";

export default function FAQ() {
  return (
    <section className="section" id="faq">
      <div className="wrap">
        <div className="section-head reveal-slide-up">
          <div className="eyebrow-badge">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
            <span>FAQ</span>
          </div>
          <h2>Questions? We&apos;ve got answers.</h2>
        </div>
        <div className="faq reveal reveal-stagger">
          <details open>
            <summary>How fast can we get started?</summary>
            <p>
              Most engagements move from kickoff to qualified meetings in about
              14 days: audit and ICP calibration, playbook training, then pod
              launch.
            </p>
          </details>
          <details>
            <summary>Do we need to change our CRM or tools?</summary>
            <p>
              No. Our team works inside your existing HubSpot or Salesforce,
              Slack and calendar. If you don&apos;t have a CRM set up yet, our RevOps
              pod builds it for you.
            </p>
          </details>
          <details>
            <summary>Who owns the data, sequences and CRM setup?</summary>
            <p>
              You do. Everything we build, from lists to workflows to reporting,
              stays with your business.
            </p>
          </details>
          <details>
            <summary>
              Can we start with just SDRs and add Account Executives later?
            </summary>
            <p>
              Yes. Our pods are modular. Start with outbound pipeline
              generation, then add full-cycle closing or RevOps as you grow.
            </p>
          </details>
          <details>
            <summary>Which markets do you cover?</summary>
            <p>
              EMEA, APAC and North America, with team overlap across European,
              Asian and US East business hours.
            </p>
          </details>
          <details>
            <summary>How do we track performance?</summary>
            <p>
              Through live CRM reporting and a weekly review of meetings booked,
              conversion metrics and messaging tests.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}
