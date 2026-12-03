"use client";

import React, { useState, useRef, useEffect } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
}

export interface ServiceCategory {
  num: string;
  id: string;
  title: string;
  tagline: string;
  items: string[];
  accent: "blue" | "cyan" | "navy" | "indigo";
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
    accent: "blue",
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
    accent: "cyan",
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
    accent: "navy",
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
    accent: "indigo",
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
    accent: "blue",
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
    accent: "cyan",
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
    accent: "navy",
  },
];

const layoutOptions = [
  { id: 1, name: "1. Bento Grid Cards" },
  { id: 2, name: "2. Interactive Tabbed Spotlight" },
  { id: 3, name: "3. Dark Navy Glassmorphism" },
  { id: 4, name: "4. Executive Accordion Stack" },
  { id: 5, name: "5. Sticky Sidebar + Cards" },
  { id: 6, name: "6. Minimalist Editorial Index" },
  { id: 7, name: "7. Two-Pillar Strategic Split" },
  { id: 8, name: "8. Compact Pill-Chip Catalog" },
  { id: 9, name: "9. Icon Medallion Grid" },
  { id: 10, name: "10. Horizontal Carousel Deck" },
];

function ServiceIcon({ index }: { index: number }) {
  const icons = [
    <svg key="0" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>,
    <svg key="1" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>,
    <svg key="2" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>,
    <svg key="3" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a4 4 0 0 1 4 4v2a4 4 0 0 1-8 0V6a4 4 0 0 1 4-4z"/><path d="M16 14a4 4 0 0 1 4 4v2H4v-2a4 4 0 0 1 4-4h8z"/></svg>,
    <svg key="4" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    <svg key="5" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    <svg key="6" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>,
  ];
  return icons[index % icons.length];
}

export default function ServicesShowcase() {
  const [selectedLayout, setSelectedLayout] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<number>(0);
  const [openAccordion, setOpenAccordion] = useState<number>(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let isVisible = true;
    let width = (canvas.width = section.offsetWidth);
    let height = (canvas.height = section.offsetHeight);

    const mouse: { x: number | null; y: number | null } = { x: null, y: null };
    const count = Math.min(260, Math.max(120, Math.floor((width * height) / 3200)));
    const particles: Particle[] = [];

    const colorPalette = [
      "rgba(0, 240, 255,",
      "rgba(56, 189, 248,",
      "rgba(10, 212, 255,",
      "rgba(52, 211, 153,",
    ];

    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.65,
        vy: (Math.random() - 0.5) * 0.65,
        radius: Math.random() * 1.4 + 1.4,
        color: colorPalette[Math.floor(Math.random() * colorPalette.length)],
        alpha: Math.random() * 0.25 + 0.75,
      });
    }

    const maxLineDist = 125;
    const maxMouseDist = 170;

    const render = () => {
      if (!isVisible) {
        animId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);
      ctx.shadowBlur = 0;

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxLineDist) {
            const alpha = (1 - dist / maxLineDist) * 0.42;
            ctx.strokeStyle = `rgba(0, 225, 255, ${alpha})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      if (mouse.x !== null && mouse.y !== null) {
        for (let i = 0; i < particles.length; i++) {
          const dx = particles[i].x - mouse.x;
          const dy = particles[i].y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxMouseDist) {
            const alpha = (1 - dist / maxMouseDist) * 0.75;
            ctx.strokeStyle = `rgba(0, 250, 255, ${alpha})`;
            ctx.lineWidth = 1.15;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      ctx.shadowBlur = 10;
      ctx.shadowColor = "rgba(0, 240, 255, 0.85)";
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        ctx.fillStyle = `${p.color} ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      }
      ctx.shadowBlur = 0;

      animId = requestAnimationFrame(render);
    };

    const handleResize = () => {
      if (!section || !canvas) return;
      width = canvas.width = section.offsetWidth;
      height = canvas.height = section.offsetHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
        });
      },
      { threshold: 0.05 }
    );

    observer.observe(section);
    window.addEventListener("resize", handleResize);
    section.addEventListener("mousemove", handleMouseMove);
    section.addEventListener("mouseleave", handleMouseLeave);

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      section.removeEventListener("mousemove", handleMouseMove);
      section.removeEventListener("mouseleave", handleMouseLeave);
      observer.disconnect();
    };
  }, []);

  const scrollCarousel = (dir: -1 | 1) => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  return (
    <section
      className="section section--navy section-why-particles svc-navy-section"
      id="it-services"
      ref={sectionRef}
    >
      <canvas ref={canvasRef} className="why-particles-canvas" aria-hidden="true" />
      <div className="wrap svc-wrap">
        {/* Section Head */}
        <div className="section-head">
          <div className="eyebrow-badge eyebrow-badge--dark">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
            </svg>
            <span>IT &amp; Technology Services</span>
          </div>
          <h2 style={{ color: "#ffffff" }}>
            End-to-end technology, cloud, AI &amp; engineering capabilities.
          </h2>
          <p>
            Select any of the 10 layout styles below to preview how your 7 core service lines look.
          </p>
        </div>

        {/* 10-Style Preview Switcher */}
        <div className="svc-switcher-bar" role="tablist" aria-label="Service layout style selector">
          {layoutOptions.map((opt) => (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={selectedLayout === opt.id}
              onClick={() => setSelectedLayout(opt.id)}
              className={`svc-switch-btn ${selectedLayout === opt.id ? "is-active" : ""}`}
            >
              {opt.name}
            </button>
          ))}
        </div>

        {/* STYLE 1: Bento Grid Cards */}
        {selectedLayout === 1 && (
          <div className="svc-l1-grid">
            {servicesData.map((s, idx) => (
              <article key={s.id} className={`svc-l1-card svc-l1-card--${s.accent}`}>
                <div className="svc-l1-top">
                  <span className="svc-l1-icon"><ServiceIcon index={idx} /></span>
                  <span className="svc-l1-num">{s.num}</span>
                </div>
                <h3>{s.title}</h3>
                <p className="svc-l1-tag">{s.tagline}</p>
                <ul className="svc-l1-list">
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        )}

        {/* STYLE 2: Interactive Tabbed Spotlight */}
        {selectedLayout === 2 && (
          <div className="svc-l2-wrap">
            <div className="svc-l2-tabs" role="tablist" aria-label="Service categories">
              {servicesData.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === idx}
                  onClick={() => setActiveTab(idx)}
                  className={`svc-l2-tab ${activeTab === idx ? "is-active" : ""}`}
                >
                  <span className="svc-l2-tab-num">{s.num}</span>
                  <span>{s.title}</span>
                </button>
              ))}
            </div>
            <div className="svc-l2-panel" role="tabpanel">
              <div className="svc-l2-panel-head">
                <span className="svc-l2-badge">Service {servicesData[activeTab].num}</span>
                <h3>{servicesData[activeTab].title}</h3>
                <p>{servicesData[activeTab].tagline}</p>
              </div>
              <div className="svc-l2-items">
                {servicesData[activeTab].items.map((item) => (
                  <div key={item} className="svc-l2-item-card">
                    <span className="svc-check">✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="svc-l2-foot">
                <a href="#contact" className="btn btn--navy btn--sm">
                  Discuss {servicesData[activeTab].title} &rarr;
                </a>
              </div>
            </div>
          </div>
        )}

        {/* STYLE 3: Dark Navy Glassmorphism Matrix */}
        {selectedLayout === 3 && (
          <div className="svc-l3-dark-wrap">
            <div className="svc-l3-grid">
              {servicesData.map((s, idx) => (
                <article key={s.id} className="svc-l3-card">
                  <div className="svc-l3-head">
                    <span className="svc-l3-icon"><ServiceIcon index={idx} /></span>
                    <span className="svc-l3-num">{s.num}</span>
                  </div>
                  <h3>{s.title}</h3>
                  <ul>
                    {s.items.map((item) => (
                      <li key={item}>
                        <span className="svc-l3-dot" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* STYLE 4: Executive Accordion Stack */}
        {selectedLayout === 4 && (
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
        )}

        {/* STYLE 5: Split Sticky Sidebar + Scrollable Cards */}
        {selectedLayout === 5 && (
          <div className="svc-l5-split">
            <aside className="svc-l5-aside">
              <span className="svc-l5-eyebrow">Full-Stack Delivery</span>
              <h3>7 Core Practice Areas</h3>
              <p>
                From strategic IT advisory and custom software to 24/7 managed infrastructure and AI automation.
              </p>
              <a href="#contact" className="btn btn--navy btn--sm">
                Request Service Scope &rarr;
              </a>
            </aside>
            <div className="svc-l5-cards">
              {servicesData.map((s, idx) => (
                <article key={s.id} className="svc-l5-card">
                  <div className="svc-l5-card-head">
                    <span className="svc-l5-icon"><ServiceIcon index={idx} /></span>
                    <div>
                      <span className="svc-l5-num">Practice {s.num}</span>
                      <h4>{s.title}</h4>
                    </div>
                  </div>
                  <ul>
                    {s.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* STYLE 6: Minimalist Editorial Index */}
        {selectedLayout === 6 && (
          <div className="svc-l6-index">
            {servicesData.map((s) => (
              <div key={s.id} className="svc-l6-row">
                <div className="svc-l6-num">{s.num}</div>
                <div className="svc-l6-title">
                  <h3>{s.title}</h3>
                  <p>{s.tagline}</p>
                </div>
                <ul className="svc-l6-list">
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {/* STYLE 7: Two-Pillar Strategic Split */}
        {selectedLayout === 7 && (
          <div className="svc-l7-pillars">
            <div className="svc-l7-col svc-l7-col--light">
              <div className="svc-l7-head">
                <span>Pillar 01</span>
                <h3>Advisory, Engineering, Cloud &amp; AI</h3>
              </div>
              <div className="svc-l7-group">
                {servicesData.slice(0, 4).map((s) => (
                  <div key={s.id} className="svc-l7-item">
                    <h4>{s.num}. {s.title}</h4>
                    <div className="svc-l7-tags">
                      {s.items.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="svc-l7-col svc-l7-col--navy">
              <div className="svc-l7-head">
                <span>Pillar 02</span>
                <h3>Teams, Managed IT &amp; Implementation</h3>
              </div>
              <div className="svc-l7-group">
                {servicesData.slice(4).map((s) => (
                  <div key={s.id} className="svc-l7-item">
                    <h4>{s.num}. {s.title}</h4>
                    <div className="svc-l7-tags">
                      {s.items.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STYLE 8: Compact Pill-Chip Catalog */}
        {selectedLayout === 8 && (
          <div className="svc-l8-catalog">
            {servicesData.map((s, idx) => (
              <div key={s.id} className="svc-l8-row">
                <div className="svc-l8-meta">
                  <span className="svc-l8-icon"><ServiceIcon index={idx} /></span>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.tagline}</p>
                  </div>
                </div>
                <div className="svc-l8-chips">
                  {s.items.map((item) => (
                    <span key={item} className="svc-l8-chip">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* STYLE 9: Icon Medallion Grid */}
        {selectedLayout === 9 && (
          <div className="svc-l9-grid">
            {servicesData.map((s, idx) => (
              <article key={s.id} className="svc-l9-card">
                <div className="svc-l9-medal">
                  <ServiceIcon index={idx} />
                </div>
                <h3>{s.title}</h3>
                <ul>
                  {s.items.map((item) => (
                    <li key={item}>
                      <span className="svc-l9-dot" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        )}

        {/* STYLE 10: Horizontal Carousel Deck */}
        {selectedLayout === 10 && (
          <div className="svc-l10-wrap">
            <div className="svc-l10-controls">
              <span>Scroll or use arrows to browse all 7 service lines</span>
              <div className="svc-l10-btns">
                <button type="button" onClick={() => scrollCarousel(-1)} aria-label="Scroll left">
                  &larr;
                </button>
                <button type="button" onClick={() => scrollCarousel(1)} aria-label="Scroll right">
                  &rarr;
                </button>
              </div>
            </div>
            <div className="svc-l10-track" ref={carouselRef}>
              {servicesData.map((s, idx) => (
                <article key={s.id} className="svc-l10-card">
                  <div className="svc-l10-card-top">
                    <span className="svc-l10-num">{s.num}</span>
                    <span className="svc-l10-icon"><ServiceIcon index={idx} /></span>
                  </div>
                  <div className="svc-l10-card-body">
                    <h3>{s.title}</h3>
                    <ul>
                      {s.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
