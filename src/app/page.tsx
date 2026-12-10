'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

const Shield = ({ className = '' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 180 220" fill="none" aria-hidden="true">
    <path d="M90 7 164 34v69c0 52-30 87-74 110-44-23-74-58-74-110V34L90 7Z" />
  </svg>
);

const Arrow = () => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M4 10h11m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Phone = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M8.2 3.7 10 7.8 7.7 9.6c1.4 3 3.7 5.3 6.7 6.7l1.8-2.3 4.1 1.8-.6 4.1c-.1.7-.7 1.2-1.4 1.2C10.1 21.1 2.9 13.9 2.9 5.7c0-.7.5-1.3 1.2-1.4l4.1-.6Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
  </svg>
);

const Check = () => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="m5 10 3.2 3.2L15 6.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const serviceIcons: Record<string, ReactNode> = {
  Termite: (
    <svg viewBox="0 0 32 32" fill="none"><path d="M16 4v24M9 10l7 4 7-4M8 20l8-4 8 4M11 5l5 5 5-5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
  ),
  Home: (
    <svg viewBox="0 0 32 32" fill="none"><path d="m5 15 11-9 11 9v12H5V15Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /><path d="M12 27v-8h8v8M22 10V7h3v6" stroke="currentColor" strokeWidth="1.7" /></svg>
  ),
  Commercial: (
    <svg viewBox="0 0 32 32" fill="none"><path d="M6 28V8h13v20M19 14h7v14M10 12h4m-4 5h4m-4 5h4m11-4h-3m3 5h-3M3 28h26" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
  ),
  Control: (
    <svg viewBox="0 0 32 32" fill="none"><path d="M16 3 27 7v9c0 7.1-4.1 11.5-11 14-6.9-2.5-11-6.9-11-14V7l11-4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /><path d="m11 16 3.2 3.2L21 12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
  ),
};

const services = [
  { icon: 'Termite', title: 'Termite Protection', copy: 'Pre and post-construction termite treatment with long-term protection plans and eligible warranties.' },
  { icon: 'Home', title: 'Residential Pest Control', copy: 'Targeted, family-conscious solutions for cockroaches, ants, rodents, mosquitoes and other common pests.' },
  { icon: 'Commercial', title: 'Commercial Solutions', copy: 'Discreet, scheduled pest management for offices, hospitality, retail, healthcare and industrial spaces.' },
  { icon: 'Control', title: 'Integrated Pest Management', copy: 'Inspection-led treatment that addresses the source, reduces recurrence and supports a healthier environment.' },
];

const steps = [
  ['01', 'Inspect', 'A trained specialist examines your property and identifies the source and scale of activity.'],
  ['02', 'Plan', 'You receive a clear, property-specific treatment plan with transparent recommendations.'],
  ['03', 'Protect', 'Our team treats the affected areas with professional equipment and careful application.'],
  ['04', 'Support', 'We provide guidance, follow-up and warranty support based on your treatment plan.'],
];

export default function Home() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  useEffect(() => {
    const page = pageRef.current;
    if (!page || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const onMove = (event: MouseEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = event.clientX / window.innerWidth - 0.5;
        const y = event.clientY / window.innerHeight - 0.5;
        page.style.setProperty('--mx', `${x * 16}px`);
        page.style.setProperty('--my', `${y * 16}px`);
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <div ref={pageRef} className="site-shell">
      <header className="site-header">
        <a href="#home" className="brand" aria-label="Asia Power Pest Control home">
          <img src="/assets/asia-power-logo.png" alt="" />
          <span className="brand-copy">
            <strong>ASIA POWER</strong>
            <small>PEST CONTROL</small>
          </span>
        </a>
        <nav className={menuOpen ? 'nav-links is-open' : 'nav-links'} aria-label="Primary navigation">
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#why-us" onClick={() => setMenuOpen(false)}>Why us</a>
          <a href="#process" onClick={() => setMenuOpen(false)}>How it works</a>
          <a href="#coverage" onClick={() => setMenuOpen(false)}>Coverage</a>
        </nav>
        <a className="header-cta" href="#contact">Book an inspection <Arrow /></a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">
          <span /><span />
        </button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-glow hero-glow-one" aria-hidden="true" />
          <div className="hero-glow hero-glow-two" aria-hidden="true" />
          <div className="particles" aria-hidden="true">
            {Array.from({ length: 14 }, (_, index) => <i key={index} />)}
          </div>
          <div className="hero-content">
            <p className="eyebrow"><span /> Kerala’s trusted pest protection specialists</p>
            <h1>Powerful Protection.<br /><em>Peaceful Living.</em></h1>
            <p className="hero-description">Professional pest control and specialized termite treatment for homes, offices and commercial properties across Kerala.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">Book an Inspection <Arrow /></a>
              <a className="button button-secondary" href="#contact"><Phone /> Call Now</a>
            </div>
            <div className="hero-trust">
              <div><Check /><span>Trained professionals</span></div>
              <div><Check /><span>Reliable aftercare</span></div>
            </div>
          </div>

          <div className="hero-visual" aria-label="Asia Power protection shield">
            <div className="radar radar-one" />
            <div className="radar radar-two" />
            <Shield className="wave wave-one" />
            <Shield className="wave wave-two" />
            <Shield className="wave wave-three" />
            <div className="logo-stage">
              <img src="/assets/asia-power-logo.png" alt="Asia Power Pest Control logo" />
              <span className="stripe-scan" />
            </div>
            <div className="visual-label">
              <span className="pulse-dot" />
              <div><small>PROTECTION STATUS</small><strong>ACTIVE · 24/7</strong></div>
            </div>
          </div>
          <div className="scroll-cue" aria-hidden="true"><span /> Explore our protection</div>
        </section>

        <section className="proof-strip" aria-label="Our track record">
          <div><strong>8<span>+</span></strong><p>Years of trusted<br />experience</p></div>
          <i />
          <div><strong>5–10</strong><p>Years warranty on eligible<br />termite treatments</p></div>
          <i />
          <div><strong>14</strong><p>Districts covered with<br />all-Kerala service</p></div>
        </section>

        <section className="services section-pattern" id="services">
          <div className="section-intro">
            <div>
              <p className="eyebrow dark"><span /> Complete pest management</p>
              <h2>Protection built around<br /><em>your space.</em></h2>
            </div>
            <p>From homes to high-demand commercial environments, our solutions combine careful inspection, targeted treatment and dependable support.</p>
          </div>
          <div className="service-grid">
            {services.map((service, index) => (
              <article className="service-card" key={service.title}>
                <span className="card-number">0{index + 1}</span>
                <div className="service-icon">{serviceIcons[service.icon]}</div>
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
                <a href="#contact">Explore service <Arrow /></a>
                <Shield className="card-shield" />
              </article>
            ))}
          </div>
        </section>

        <section className="why-section" id="why-us">
          <div className="why-visual">
            <Shield className="why-outline outline-a" />
            <Shield className="why-outline outline-b" />
            <div className="why-logo"><img src="/assets/asia-power-logo.png" alt="" /></div>
            <div className="experience-badge"><strong>8+</strong><span>YEARS<br />PROTECTING KERALA</span></div>
          </div>
          <div className="why-content">
            <p className="eyebrow"><span /> The Asia Power difference</p>
            <h2>Technical expertise.<br /><em>Human reassurance.</em></h2>
            <p className="why-lead">We understand that pest control is about more than removing a problem. It is about restoring comfort, confidence and control to your space.</p>
            <div className="benefit-list">
              <div><span><Check /></span><p><strong>Inspection-first approach</strong>We identify the cause before recommending any treatment.</p></div>
              <div><span><Check /></span><p><strong>Property-specific solutions</strong>Every plan is tailored to your building, activity and risk level.</p></div>
              <div><span><Check /></span><p><strong>Clear warranty support</strong>Eligible termite treatments include documented 5–10 year warranty options.</p></div>
            </div>
            <a className="text-link" href="#process">See how we work <Arrow /></a>
          </div>
        </section>

        <section className="process-section section-pattern" id="process">
          <div className="process-heading">
            <p className="eyebrow dark"><span /> Simple, transparent process</p>
            <h2>From concern to <em>confidence.</em></h2>
          </div>
          <div className="steps">
            {steps.map(([number, title, copy]) => (
              <article className="step" key={number}>
                <div className="step-number">{number}</div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="coverage" id="coverage">
          <div className="coverage-copy">
            <p className="eyebrow"><span /> Wherever you are in Kerala</p>
            <h2>One standard of protection.<br /><em>Statewide reach.</em></h2>
            <p>Our service network covers all 14 districts, bringing trained specialists and dependable pest management to homes and businesses across Kerala.</p>
            <div className="districts">
              {['Thiruvananthapuram', 'Kollam', 'Alappuzha', 'Ernakulam', 'Thrissur', 'Kozhikode'].map(item => <span key={item}><i />{item}</span>)}
              <span className="more">+ 8 more districts</span>
            </div>
          </div>
          <div className="coverage-graphic" aria-hidden="true">
            <div className="map-orbit orbit-one" />
            <div className="map-orbit orbit-two" />
            <Shield className="coverage-shield" />
            <div className="map-core"><strong>14</strong><span>DISTRICTS</span></div>
            {[1, 2, 3, 4, 5].map(item => <i className={`map-pin pin-${item}`} key={item} />)}
          </div>
        </section>

        <section className="cta-section" id="contact">
          <Shield className="cta-shield cta-one" />
          <Shield className="cta-shield cta-two" />
          <div>
            <p className="eyebrow"><span /> Take the first step</p>
            <h2>Ready for a pest-free space?</h2>
            <p>Schedule a professional inspection and get a clear protection plan for your property.</p>
          </div>
          <div className="cta-actions">
            <a className="button button-primary" href="mailto:info@asiapowerpestcontrol.com?subject=Inspection%20request">Book an Inspection <Arrow /></a>
            <a className="button button-secondary" href="mailto:info@asiapowerpestcontrol.com"><Phone /> Request a Call</a>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-brand">
          <a href="#home" className="brand">
            <img src="/assets/asia-power-logo.png" alt="" />
            <span className="brand-copy"><strong>ASIA POWER</strong><small>PEST CONTROL</small></span>
          </a>
          <p>Powerful protection for peaceful living, across Kerala.</p>
        </div>
        <div className="footer-links">
          <div><strong>Services</strong><a href="#services">Termite control</a><a href="#services">Home protection</a><a href="#services">Commercial solutions</a></div>
          <div><strong>Company</strong><a href="#why-us">Why Asia Power</a><a href="#process">Our process</a><a href="#coverage">Service coverage</a></div>
          <div><strong>Contact</strong><a href="#contact">Book inspection</a><a href="mailto:info@asiapowerpestcontrol.com">Email our team</a></div>
        </div>
        <div className="footer-bottom"><span>© {year} Asia Power Pest Control. All rights reserved.</span><span>Professional pest management across Kerala</span></div>
      </footer>
    </div>
  );
}
