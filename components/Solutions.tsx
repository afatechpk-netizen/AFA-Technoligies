import React from "react";

export default function Solutions() {
  return (
    <section className="section" id="solutions">
      <div className="wrap">
        <div className="section-head reveal-slide-up">
          <div className="eyebrow-badge">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polygon points="12 2 2 7 12 12 22 7 12 2" />
              <polyline points="2 12 12 17 22 12" />
              <polyline points="2 17 12 22 22 17" />
            </svg>
            <span>Solutions</span>
          </div>
          <h2>Modular revenue pods built for your growth stage.</h2>
          <p>
            Whether you need top-of-funnel pipeline velocity or end-to-end deal
            closing, deploy the exact capability your revenue team lacks.
          </p>
        </div>
        <div className="pods reveal reveal-stagger">
          <article className="pod">
            <div>
              <h3>Outbound SDR and pipeline generation</h3>
              <span className="pod-role">Sales Development Representatives</span>
            </div>
            <div>
              <p>
                Dedicated SDRs run hyper-personalized cold email, LinkedIn
                social selling and targeted outbound calling against your exact
                Ideal Customer Profile.
              </p>
              <p className="pod-get">
                <b>You get:</b> calendar-booked discovery meetings with
                decision-makers who fit your ICP.
              </p>
            </div>
            <ul>
              <li>Prospecting and appointment setting</li>
              <li>Cold calling</li>
              <li>LinkedIn outreach</li>
              <li>Multi-channel sequences</li>
            </ul>
          </article>

          <article className="pod">
            <div>
              <h3>Full-cycle Account Executives</h3>
              <span className="pod-role">Enterprise closers</span>
            </div>
            <div>
              <p>
                Experienced AEs own the sales cycle from first discovery and
                product demo through proposal negotiation and contract
                signature.
              </p>
              <p className="pod-get">
                <b>You get:</b> faster deal velocity and closed-won recurring
                revenue, without founders stuck on every sales call.
              </p>
            </div>
            <ul>
              <li>Discovery calls</li>
              <li>Product demos</li>
              <li>Proposal and negotiation</li>
              <li>Deal closing</li>
            </ul>
          </article>

          <article className="pod">
            <div>
              <h3>RevOps and GTM infrastructure</h3>
              <span className="pod-role">The engine behind the pods</span>
            </div>
            <div>
              <p>
                We set up and manage your outbound tech stack, CRM workflows in
                Salesforce or HubSpot, ICP data enrichment and email domain
                deliverability.
              </p>
              <p className="pod-get">
                <b>You get:</b> a clean, measurable, repeatable go-to-market
                engine that you own completely.
              </p>
            </div>
            <ul>
              <li>CRM setup and hygiene</li>
              <li>Data enrichment</li>
              <li>Sequence automation</li>
              <li>Live reporting dashboards</li>
            </ul>
          </article>
        </div>
        <div className="pods-foot">
          <span>Not sure which pod fits your stage?</span>
          <a className="btn btn--navy btn--sm" href="#contact">
            Book a free 25-minute strategy session
          </a>
        </div>
      </div>
    </section>
  );
}
