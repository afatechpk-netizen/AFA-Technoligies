"use client";

import React, { useState } from "react";

export interface ServiceCategory {
  num: string;
  id: string;
  title: string;
  tagline: string;
  items: string[];
}

const servicesData: ServiceCategory[] = [
  {
    num: "01",
    id: "it-consulting",
    title: "IT Consulting",
    tagline: "Strategic technology roadmaps and enterprise architecture guidance.",
    items: [
      "IT Strategy & Planning",
      "Digital Transformation",
      "Technology Consulting",
      "IT Infrastructure Consulting",
      "IT Project Management",
    ],
  },
  {
    num: "02",
    id: "software-dev",
    title: "Software & Application Development",
    tagline: "End-to-end engineering for web, mobile, and enterprise platforms.",
    items: [
      "Custom Software Development",
      "Web Application Development",
      "Mobile App Development",
      "ERP & CRM Solutions",
      "API Integration",
    ],
  },
  {
    num: "03",
    id: "cloud-infra",
    title: "Cloud & Infrastructure Services",
    tagline: "Resilient cloud migration, DevOps pipelines, and infrastructure scale.",
    items: [
      "Cloud Consulting & Migration",
      "AWS & Azure Solutions",
      "Server Management",
      "Network Infrastructure",
      "DevOps Solutions",
    ],
  },
  {
    num: "04",
    id: "ai-transformation",
    title: "AI & Digital Transformation",
    tagline: "Practical AI integration, voice agents, and workflow automation.",
    items: [
      "AI Consulting",
      "AI Integration",
      "Business Process Automation",
      "AI Chatbot & Voice Solutions",
      "Digital Transformation Consulting",
    ],
  },
  {
    num: "05",
    id: "resource-augmentation",
    title: "Resource Augmentation",
    tagline: "Vetted engineers, PMs, and IT specialists embedded in your team.",
    items: [
      "IT Staff Augmentation",
      "Dedicated Developers",
      "Software Engineers",
      "Project Managers",
      "Technical & IT Specialists",
    ],
  },
  {
    num: "06",
    id: "managed-services",
    title: "Managed Services",
    tagline: "24/7 monitoring, helpdesk, and proactive infrastructure operations.",
    items: [
      "Managed IT Support",
      "IT Infrastructure Management",
      "Network & Server Management",
      "Cloud Management",
      "Helpdesk & Technical Support",
      "System Monitoring & Maintenance",
    ],
  },
  {
    num: "07",
    id: "software-implementation",
    title: "Software Implementation",
    tagline: "Seamless ERP/CRM rollouts, customization, and post-launch support.",
    items: [
      "ERP Implementation",
      "CRM Implementation",
      "Enterprise Software Implementation",
      "Software Configuration & Customization",
      "System Integration",
      "Software Deployment & Support",
    ],
  },
];

export default function ServicesShowcase() {
  const [openAccordion, setOpenAccordion] = useState<number>(0);

  return (
    <section className="section svc-white-section" id="it-services">
      <div className="wrap">
        {/* Section Head */}
        <div className="section-head">
          <div className="eyebrow-badge">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
            </svg>
            <span>IT &amp; Technology Services</span>
          </div>
          <h2>End-to-end technology, cloud, AI &amp; engineering capabilities.</h2>
        </div>

        <div className="svc-l4-stack">
          {servicesData.map((s, idx) => {
            const isOpen = openAccordion === idx;
            return (
              <div key={s.id} className={`svc-l4-row ${isOpen ? "is-open" : ""}`}>
                <button
                  type="button"
                  className="svc-l4-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenAccordion(isOpen ? -1 : idx)}
                >
                  <div className="svc-l4-left">
                    <span className="svc-l4-num">{s.num}</span>
                    <div>
                      <strong>{s.title}</strong>
                      <small>{s.tagline}</small>
                    </div>
                  </div>
                  <div className="svc-l4-right">
                    <span className="svc-l4-count">{s.items.length} services</span>
                    <span className="svc-l4-chevron">{isOpen ? "−" : "+"}</span>
                  </div>
                </button>
                {isOpen && (
                  <div className="svc-l4-body">
                    <ul>
                      {s.items.map((item) => (
                        <li key={item}>
                          <span className="svc-check">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
