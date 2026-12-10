import Image from "next/image";
import { EnquiryForm } from "./enquiry-form";
import { SiteNav } from "./site-nav";

const officeMapUrl = "https://maps.app.goo.gl/LvQb9s3b28hYaGNw6?g_st=awb";
const officeMapEmbedUrl = "https://www.google.com/maps?cid=640521973765121155&output=embed";
const officeEmail = "asiapowerpestcontrol@gmail.com";
const whatsappNumber = "918089998124";
const displayPhone = "+91 80899 98124";

const services = [
  {
    id: "termite", title: "Termite Protection",
    description: "Pre- and post-construction treatments to address termite activity and protect vulnerable areas.",
    photos: [
      { file: "image3.png", width: 576, height: 1280, alt: "Technician working in a room corner" },
      { file: "WhatsApp Image 2026-12-10 at 1.11.14 PM.jpeg", width: 899, height: 1599, alt: "Technician working along the floor edge" },
    ],
  },
  {
    id: "residential", title: "Residential Pest Control",
    description: "Targeted pest control for common household pests, including cockroaches, ants, rodents and mosquitoes.",
    photos: [
      { file: "image4.png", width: 576, height: 1280, alt: "Technician applying treatment below a window" },
      { file: "WhatsApp Image 2026-12-10 at 1.11.13 PM.jpeg", width: 899, height: 1599, alt: "Technician working at the base of a tiled wall" },
    ],
  },
  {
    id: "commercial", title: "Commercial Pest Control",
    description: "Planned pest management for offices, shops and other commercial properties, with scheduling around your operations.",
    photos: [
      { file: "image2.png", width: 576, height: 1280, alt: "Technician working along a hallway wall" },
      { file: "WhatsApp Image 2026-12-10 at 2.11.45 PM.jpeg", width: 899, height: 1599, alt: "Technician crouching below a staircase" },
    ],
  },
  {
    id: "integrated", title: "Integrated Pest Management",
    description: "Inspection, targeted treatment and monitoring to address the source of recurring pest problems.",
    photos: [
      { file: "WhatsApp Image 2026-12-10 at 1.11.12 PM.jpeg", width: 576, height: 1280, alt: "Technician using a spray wand alongside a wall" },
      { file: "WhatsApp Image 2026-12-10 at 1.11.15 PM.jpeg", width: 576, height: 1280, alt: "Technician working beside an open doorway" },
    ],
  },
];

const reasons = [
  ["Experienced professionals", "Our technicians check visible signs of activity and likely entry points, then walk you through what they found."],
  ["Targeted pest management", "We tailor the treatment to the pest and the areas it uses for shelter, food or access."],
  ["Homes and businesses", "We plan around your household or business routine and discuss access to the areas that need treatment."],
  ["Transparent pricing", "Before you decide, we explain the estimated cost, which areas the treatment covers and what follow-up is included."],
  ["Clear communication", "You’ll know what to prepare before the visit and have a chance to ask questions about the treatment and any precautions."],
  ["After-service support", "We explain what to watch for after treatment and share practical ways to reduce the chances of pests returning."],
];

const steps = [
  ["Inspection", "Tell us where and when you’ve noticed activity. We check the affected areas and nearby doors, wall edges and other likely entry points to identify the pest and where it may be coming from."],
  ["Treatment Planning", "We explain the recommended treatment, which areas it covers and the estimated cost. Before the visit, we let you know if you need to clear access, move belongings or make arrangements for pets."],
  ["Pest Control Treatment", "Our team treats the agreed areas. We explain any precautions for your specific treatment, including when you can use the treated rooms again and what to avoid cleaning immediately afterward."],
  ["After-Service Support", "We share practical steps to reduce the chance of pests returning, such as sealing gaps or addressing moisture. We also explain what to watch for and how to arrange any follow-up included in your plan."],
];

const districts = ["Kasaragod", "Kannur", "Wayanad", "Kozhikode", "Malappuram", "Palakkad", "Thrissur", "Ernakulam", "Idukki", "Kottayam", "Alappuzha", "Pathanamthitta", "Kollam", "Thiruvananthapuram"];

const faqs = [
  ["Do you offer termite treatment?", "Yes. We offer pre-construction and post-construction treatments. An inspection helps determine the right treatment for the property."],
  ["What happens during an inspection?", "A technician checks signs of activity, affected areas and likely entry points before recommending a treatment plan."],
  ["How long does a treatment take?", "Timing depends on the property size, pest activity and treatment method. Ask for an estimate and any preparation or re-entry instructions when you arrange service."],
  ["Is service available in my district?", "We are based in Thanniyam, Thrissur. Confirm service availability for your specific location and the treatment you need before booking."],
  ["Does termite treatment include a warranty?", "Ask for the warranty terms in writing before booking. Eligibility, duration, exclusions and follow-up requirements depend on the treatment plan."],
];

function Brand() {
  return (
    <a href="#home" className="brand" aria-label="Asia Power Pest Control home">
      <Image src="/assets/asia-power-logo.png" alt="" width={49} height={49} />
      <span><strong>Asia Power</strong><small>Pest Control Service</small></span>
    </a>
  );
}

function Icon({ name }: { name: "arrow" | "phone" | "pin" | "check" }) {
  const paths = {
    arrow: "M4 12h15m-6-6 6 6-6 6",
    phone: "M8 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-3l-5-2-2 3a12 12 0 0 1-7-7l3-2-2-5Z",
    pin: "M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0ZM12 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z",
    check: "M8 12l3 3 5-6m5 3a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
  };

  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>;
}

export default function Home() {
  return (
    <div id="home">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="container header-inner">
          <Brand />
          <SiteNav />
        </div>
      </header>

      <main id="main">
        <section className="hero">
          <Image className="hero-photo" src="/assets/hero-treatment.png" fill sizes="100vw" preload alt="" />
          <div className="container hero-inner">
            <div>
              <p className="eyebrow">Professional Pest Control Services</p>
              <h1>Powerful Protection.<br /><span>Peaceful Living.</span></h1>
              <p className="lead">Protect your home, business and valuable property with professional pest control and termite treatment solutions across Kerala.</p>
              <div className="actions">
                <a className="button primary" href="#contact">Book an Inspection <Icon name="arrow" /></a>
                <a className="button secondary" href="#contact"><Icon name="phone" /> Contact Options</a>
              </div>
            </div>
          </div>
          <section className="trust" aria-label="Company experience and service information">
            <dl className="container trust-grid">
              <div><dt>Years of experience</dt><dd>8+</dd></div>
              <div><dt>Termite warranty</dt><dd>Ask about eligibility</dd></div>
              <div><dt>District availability</dt><dd>Check your area</dd></div>
            </dl>
          </section>
        </section>

        <section className="section" id="about">
          <div className="container split">
            <Image className="photo about-photo" src="/assets/work/WhatsApp%20Image%202026-12-10%20at%202.11.38%20PM.jpeg" width={576} height={1280} sizes="(max-width: 780px) 100vw, 50vw" alt="Asia Power technician working beside a barred window" />
            <div>
              <p className="eyebrow">About Us</p>
              <h2>Pest management from a local team</h2>
              <p>Asia Power Pest Control Service is based in Thanniyam, Thrissur, Kerala. We help homeowners and businesses identify pest problems and choose practical treatments for their properties.</p>
              <p>We focus on careful inspections, quality workmanship and clear communication. Our goal is to leave customers with a better understanding of the problem and practical advice for preventing it from returning.</p>
              <a className="text-link" href="#process">See how we work <Icon name="arrow" /></a>
            </div>
          </div>
        </section>

        <section className="section tinted" id="services">
          <div className="container">
            <div className="section-heading"><p className="eyebrow">Our Services</p><h2>Pest control for homes and businesses</h2></div>
            <div className="service-grid">
              {services.map((service) => (
                <article className="service-card" id={service.id} key={service.id}>
                  <div className="service-photos">
                    {service.photos.map(({ file, width, height, alt }) => (
                      <Image key={file} className="photo service-photo" src={`/assets/work/${encodeURIComponent(file)}`} width={width} height={height} sizes="(max-width: 520px) 50vw, (max-width: 980px) 25vw, 13vw" alt={alt} />
                    ))}
                  </div>
                  <div className="card-body">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <a className="text-link" href="#contact" aria-label={`Enquire about ${service.title}`}>Enquire Now <Icon name="arrow" /></a>
                  </div>
                </article>
              ))}
            </div>
            <section className="faq-layout" id="faq" aria-labelledby="faq-heading">
              <div><p className="eyebrow">FAQ</p><h3 id="faq-heading">Frequently asked questions</h3></div>
              <div className="faq-list">
                {faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
              </div>
            </section>
          </div>
        </section>

        <section className="section" id="why-us">
          <div className="container">
            <div className="split section-intro">
              <div>
                <p className="eyebrow">Why Choose Us</p>
                <h2>What you can expect from our team</h2>
                <p>Working from Thanniyam, Thrissur, our team helps homeowners and businesses understand what’s happening on their property and choose a treatment that fits their needs.</p>
              </div>
              <Image className="photo section-photo" src="/assets/about.webp" width={1100} height={733} sizes="(max-width: 780px) 90vw, (max-width: 1440px) 43vw, 602px" alt="Two pest control technicians reviewing a checklist outside a home" />
            </div>
            <ul className="reason-grid">
              {reasons.map(([title, description]) => <li key={title}><Icon name="check" /><div><h3>{title}</h3><p>{description}</p></div></li>)}
            </ul>
          </div>
        </section>

        <section className="section tinted" id="process">
          <div className="container">
            <div className="split section-intro">
              <div>
                <p className="eyebrow">Our Process</p>
                <h2>From inspection to follow-up</h2>
                <p>We start with what you’ve noticed at your home or business. The inspection helps us decide which areas need treatment and explain what you can expect before, during and after the visit.</p>
              </div>
              <Image className="photo section-photo" src="/assets/hero.webp" width={1400} height={933} sizes="(max-width: 780px) 90vw, (max-width: 1440px) 43vw, 602px" alt="Pest control technician using a flashlight to inspect an exterior doorframe" />
            </div>
            <ol className="process-grid">
              {steps.map(([title, description], index) => <li key={title}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{description}</p></li>)}
            </ol>
          </div>
        </section>

        <section className="section" id="coverage">
          <div className="container split coverage">
            <div>
              <p className="eyebrow">Service Areas</p>
              <h2>Based in Thrissur, Kerala</h2>
              <p>Use the district list as a reference when enquiring. Availability depends on your location and the service you need.</p>
              <ul className="districts" aria-label="Districts of Kerala">
                {districts.map((district) => <li key={district}>{district}</li>)}
              </ul>
            </div>
            <div className="office-map">
              <iframe src={officeMapEmbedUrl} title="Asia Power Pest Control office on Google Maps" loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
              <a className="text-link" href={officeMapUrl}><Icon name="pin" /> Open office location in Google Maps</a>
            </div>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="container split contact">
            <div>
              <p className="eyebrow">Contact</p>
              <h2>Book an inspection</h2>
              <p>For an inspection, have your property location and a short description of the pest problem ready.</p>
              <address>
                <strong>Asia Power Pest Control Service</strong>
                <span>Thanniyam, Thrissur, Kerala</span>
                <a className="text-link" href={`tel:+${whatsappNumber}`}>{displayPhone}</a>
                <a className="text-link break-all" href={`mailto:${officeEmail}`}>{officeEmail}</a>
              </address>
              <a className="text-link" href={officeMapUrl}><Icon name="pin" /> Get Directions on Google Maps</a>
            </div>
            <EnquiryForm whatsappNumber={whatsappNumber} services={services.map(({ id, title }) => ({ id, title }))} />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div><Brand /><p>Professional pest control and termite treatment for homes and businesses in Kerala.</p></div>
            <div><h2>Quick Links</h2><a href="#about">About Us</a><a href="#process">Our Process</a><a href="#coverage">Service Areas</a><a href="#faq">FAQ</a></div>
            <div><h2>Services</h2>{services.map(({ id, title }) => <a href={`#${id}`} key={id}>{title}</a>)}</div>
            <div><h2>Contact</h2><a href={officeMapUrl}>Thanniyam, Thrissur, Kerala</a><a className="break-all" href={`mailto:${officeEmail}`}>{officeEmail}</a><a href="#contact">Book an Inspection</a></div>
          </div>
          <p className="copyright">© 2026 Asia Power Pest Control. All rights reserved.</p>
        </div>
      </footer>

      <aside className="floating-social" aria-label="Social media and WhatsApp links">
        <a
          className="floating-social-link is-whatsapp"
          href={`https://wa.me/${whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Asia Power Pest Control on WhatsApp"
          title="WhatsApp"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-2-1.2 7.5 7.5 0 0 1-1.4-1.7c-.1-.2 0-.4.1-.5l.4-.4.2-.4c.1-.1 0-.3 0-.4s-.6-1.4-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3s-.8.8-.8 1.9.8 2.2 1 2.4a9.2 9.2 0 0 0 3.5 3.1c.5.2.9.4 1.2.5.5.2 1 .1 1.3.1.4-.1 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1 0-.1-.2-.2-.4-.3Z" />
          </svg>
        </a>
        <a
          className="floating-social-link is-facebook"
          href="https://www.facebook.com/share/1emPGKq4hm/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow Asia Power Pest Control on Facebook"
          title="Facebook"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 4v2.2H8v3h2.5V21h3Z" />
          </svg>
        </a>
        <a
          className="floating-social-link is-instagram"
          href="https://www.instagram.com/asiapower_pestcontrol?utm_source=qr&fqnt=OXp6OHNxN29uM2xn"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow Asia Power Pest Control on Instagram"
          title="Instagram"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
          </svg>
        </a>
      </aside>
    </div>
  );
}
