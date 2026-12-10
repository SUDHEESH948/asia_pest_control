"use client";

import { useState } from "react";

const links = [
  ["Home", "#home"],
  ["About Us", "#about"],
  ["Services", "#services"],
  ["Our Process", "#process"],
  ["Service Areas", "#coverage"],
  ["Contact", "#contact"],
];

export function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="primary-nav" onClick={() => setOpen(!open)}>
        {open ? "Close menu" : "Menu"}
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d={open ? "m6 6 12 12M18 6 6 18" : "M4 6h16M4 12h16M4 18h16"} />
        </svg>
      </button>
      <nav aria-label="Primary navigation" className="primary-nav" data-open={open} id="primary-nav">
        {links.map(([label, href]) => <a href={href} key={href} onClick={() => setOpen(false)}>{label}</a>)}
        <a href="#contact" className="button primary" onClick={() => setOpen(false)}>Book an Inspection</a>
      </nav>
    </>
  );
}
