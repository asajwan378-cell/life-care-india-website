import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const phoneRitesh = '9990995161';
const phoneSunil = '7982984108';
const email = 'lifecareindiarosystem@gmail.com';
const address = 'H.No. 337, Durga Vihar Phase-1, Najafgarh, Dindar Pur, South West Delhi - 110043, India';
const wa = (number) => `https://wa.me/91${number}`;
const pageTitles = {
  about: ['About Us | LIFE CARE INDIA', 'Learn about LIFE CARE INDIA, an integrated facility management and technical solutions provider committed to safety, quality and reliability.'],
  services: ['Our Services | LIFE CARE INDIA', 'Explore electrical, civil, mechanical, instrumentation, RO water purifier and facility management services from LIFE CARE INDIA.'],
  'why-us': ['Why Choose Us | LIFE CARE INDIA', 'Discover the safety, quality, sustainability, reliability and professional service values at LIFE CARE INDIA.'],
  contact: ['Contact Us | LIFE CARE INDIA', 'Contact LIFE CARE INDIA for facility management and technical solutions in South West Delhi.'],
};
const pageHref = (id) => id === 'home' ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}#/${id}`;

const Icon = ({ name, size = 25 }) => {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  const paths = {
    bolt: <><path d="m13 2-3 8h7l-6 12 1-9H6l7-11Z" /></>,
    building: <><path d="M4 21V5l8-3 8 3v16M2 21h20"/><path d="M9 21v-4h6v4M8 8h.01M12 8h.01M16 8h.01M8 12h.01M12 12h.01M16 12h.01"/></>,
    gear: <><circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.8-1l-1.6.6-1.4-2.4L7 15a8 8 0 0 1 0-2l-1.5-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.8 1l1.6-.6 1.4 2.4L19 13a8 8 0 0 1 .4 2Z"/></>,
    gauge: <><path d="M4 19a9 9 0 1 1 16 0"/><path d="m12 13 4-4M7 19h10"/><circle cx="12" cy="13" r="1"/></>,
    droplet: <><path d="M12 22a7 7 0 0 0 7-7c0-4-7-13-7-13S5 11 5 15a7 7 0 0 0 7 7Z"/><path d="M9 16a3 3 0 0 0 3 3"/></>,
    tools: <><path d="m14.7 6.3 3 3M3 21l7.6-7.6M15 4a5 5 0 0 0 5 5l-3 3-5-5 3-3ZM8 13l3 3-5 5H3v-3l5-5Z"/></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    phone: <><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.7L7.7 9.7a16 16 0 0 0 6.6 6.6l1.3-1.3a2 2 0 0 1 1.7-.6l3 .5a2 2 0 0 1 1.7 2Z"/></>,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    clock: <><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></>,
  };
  return <svg {...common}>{paths[name] || paths.check}</svg>;
};

const services = [
  { icon: 'bolt', title: 'Electrical Works', text: 'Dependable electrical installation, maintenance and testing for safe, efficient operations.', items: ['Installation & maintenance', 'Troubleshooting & thermography', 'Earth pit & relay testing'] },
  { icon: 'building', title: 'Civil Work', text: 'Practical civil support that helps keep your spaces sound, functional and cared for.', items: ['Construction', 'Repair', 'Maintenance'] },
  { icon: 'gear', title: 'Mechanical Work', text: 'Technical support for the equipment and systems that keep your facility moving.', items: ['HVAC', 'Pumps & motors', 'Mechanical maintenance'] },
  { icon: 'gauge', title: 'Instrumentation Work', text: 'Accurate instrumentation solutions from installation through ongoing upkeep.', items: ['Calibration', 'Installation & maintenance', 'Instrumentation solutions'] },
  { icon: 'droplet', title: 'RO Water Purifier', text: 'Reliable water purifier support to help your RO system perform at its best.', items: ['RO installation', 'Annual maintenance (AMC)', 'Service & repair'] },
  { icon: 'tools', title: 'Facility Management', text: 'Responsive, end-to-end support tailored to the day-to-day needs of your site.', items: ['General repair & maintenance', 'Manpower support', 'Consultancy & other solutions'] },
];
const values = [
  ['Safety', 'A careful approach to work, people and the spaces we support.'],
  ['Quality', 'Thoughtful service and attention to detail at every step.'],
  ['Sustainability', 'Practical solutions with long-term performance in mind.'],
  ['Reliability', 'Responsive support you can count on for essential operations.'],
  ['Professional Service', 'Clear communication and respectful, capable delivery.'],
];

function Logo({ light = false }) {
  return <a className={`brand ${light ? 'brand-light' : ''}`} href={import.meta.env.BASE_URL} aria-label="Life Care India home">
    <img className="brand-logo" src={`${import.meta.env.BASE_URL}life-care-india-logo.jpeg`} alt="LIFE CARE INDIA logo" />
    <span className="brand-copy"><strong>LIFE CARE <b>INDIA</b></strong><small>SAFETY&nbsp; | &nbsp;QUALITY&nbsp; | &nbsp;SUSTAINABILITY</small></span>
  </a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [['Home','home'],['About Us','about'],['Our Services','services'],['Why Choose Us','why-us'],['Contact Us','contact']];
  return <>
    <div className="topbar"><div className="container topbar-inner"><span><Icon name="clock" size={15}/> End-to-end facility & technical solutions</span><span className="top-contact"><a href={`tel:+91${phoneRitesh}`}>Ritesh: +91 {phoneRitesh}</a><i/> <a href={`tel:+91${phoneSunil}`}>Sunil: +91 {phoneSunil}</a></span></div></div>
    <header className="header"><div className="container nav-wrap"><Logo/><button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}><Icon name="menu"/></button>
      <nav className={open ? 'nav open' : 'nav'} aria-label="Main navigation">{links.map(([label, id]) => <a key={id} onClick={() => setOpen(false)} className={id === 'home' ? 'nav-link active' : 'nav-link'} href={pageHref(id)}>{label}</a>)}<a className="nav-cta" href={pageHref('contact')} onClick={() => setOpen(false)}>Let’s talk <Icon name="arrow" size={16}/></a></nav>
    </div></header>
  </>;
}

function SectionEyebrow({ children, light = false }) { return <div className={`eyebrow ${light ? 'eyebrow-light' : ''}`}><span/>{children}</div>; }

function Hero() {
  return <section className="hero" id="home"><div className="hero-image"/><div className="hero-shade"/><div className="container hero-content">
    <SectionEyebrow light>YOUR PARTNER IN RELIABLE SOLUTIONS</SectionEyebrow>
    <h1>Complete Facility &amp;<br/><em>Technical Solutions</em><br/>Under One Roof.</h1>
    <p>From electrical and civil works to mechanical, instrumentation and facility management — one trusted partner for the systems your site depends on.</p>
    <div className="hero-actions"><a className="button button-teal" href={pageHref('services')}>Explore Our Services <Icon name="arrow" size={18}/></a><a className="button button-glass" href={pageHref('contact')}>Contact Us</a></div>
    <div className="hero-proof"><span className="proof-icon"><Icon name="shield"/></span><span><strong>ISO 9001:2015 Certified</strong><small>Committed to quality in every solution</small></span><span className="proof-separator"/><span className="proof-mini">Safety<br/>first</span></div>
  </div><a href={pageHref('about')} className="scroll-cue" aria-label="Scroll to company introduction"><span/></a></section>;
}

function About() {
  return <section className="section about" id="about"><div className="container about-grid"><div className="about-visual"><img src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1000&q=85" alt="Technical professional inspecting industrial equipment" loading="lazy"/><div className="about-badge"><span className="badge-icon"><Icon name="shield" size={28}/></span><span><strong>ISO 9001:2015</strong><small>Certified Company</small></span></div><div className="visual-caption"><span>Integrated support.</span><br/>Made for dependable operations.</div></div>
    <div className="about-copy"><SectionEyebrow>ABOUT LIFE CARE INDIA</SectionEyebrow><h2>Practical expertise.<br/><em>One reliable partner.</em></h2><p className="lead">LIFE CARE INDIA provides integrated facility management and technical solutions for the essential systems that keep your operations running.</p><p>Our services bring electrical, civil, mechanical, instrumentation, RO water purifier and facility management support together under one roof. We focus on responsive service, careful work and solutions aligned to your needs.</p><div className="values-grid">{values.slice(0,4).map(([title])=><div className="value-pill" key={title}><span><Icon name="check" size={14}/></span>{title}</div>)}</div><a className="text-link" href={pageHref('why-us')}>Get to know us <Icon name="arrow" size={17}/></a></div>
  </div></section>;
}

function Services() {
  return <section className="section services" id="services"><div className="container"><div className="section-heading"><div><SectionEyebrow>WHAT WE DO</SectionEyebrow><h2>Solutions for every<br/><em>part of your facility.</em></h2></div><p>Technical know-how and dependable service, delivered across the systems your workplace relies on every day.</p></div>
    <div className="service-grid">{services.map((service, i)=><article className="service-card" key={service.title}><div className="service-card-top"><span className="service-icon"><Icon name={service.icon} size={26}/></span><span className="service-num">0{i+1}</span></div><h3>{service.title}</h3><p>{service.text}</p><ul>{service.items.map(item=><li key={item}><Icon name="check" size={14}/>{item}</li>)}</ul><a href={pageHref('contact')} className="card-link" aria-label={`Enquire about ${service.title}`}><Icon name="arrow" size={18}/></a></article>)}</div>
    </div></section>;
}

function WhyUs() {
  return <section className="why" id="why-us"><div className="why-photo"/><div className="why-overlay"/><div className="container why-content"><div className="why-text"><SectionEyebrow light>WHY LIFE CARE INDIA</SectionEyebrow><h2>Reliable support.<br/><em>Thoughtful solutions.</em></h2><p>Facility needs are connected. We bring the right technical services together, with a commitment to safe work, consistent quality and professional care.</p><a href={pageHref('contact')} className="button button-teal">Talk to our team <Icon name="arrow" size={18}/></a></div><div className="why-values">{values.map(([title, text], i)=><div className="why-value" key={title}><span className="why-index">0{i+1}</span><div><h3>{title}</h3><p>{text}</p></div><Icon name="check" size={19}/></div>)}</div></div></section>;
}

function Certification() {
 return <section className="cert-strip"><div className="container cert-inner"><div className="cert-seal"><Icon name="shield" size={30}/><span>ISO</span></div><div className="cert-copy"><span>OUR QUALITY COMMITMENT</span><h2>ISO 9001:2015 <em>Certified Company</em></h2></div><p>A quality-led approach that guides the way we serve and support your facility.</p><span className="cert-dots" aria-hidden="true">✳</span></div></section>;
}

function Contact() {
  const [status, setStatus] = useState('');
  function submit(e) {
    e.preventDefault();
    if (!e.currentTarget.reportValidity()) return;
    setStatus('Thanks for reaching out. This website does not have a submission service configured yet. Please call or WhatsApp us directly.');
    e.currentTarget.reset();
  }
  return <section className="section contact" id="contact"><div className="container"><div className="section-heading contact-heading"><div><SectionEyebrow>GET IN TOUCH</SectionEyebrow><h2>Let’s solve your<br/><em>facility needs.</em></h2></div><p>Tell us what support you need. Our team is here to help you find the right solution.</p></div>
  <div className="contact-grid"><div className="contact-info"><div className="contact-card"><span className="contact-icon"><Icon name="phone"/></span><div><small>CALL OUR TEAM</small><a href={`tel:+91${phoneRitesh}`}><strong>Ritesh</strong> +91 {phoneRitesh}</a><a href={`tel:+91${phoneSunil}`}><strong>Sunil</strong> +91 {phoneSunil}</a></div></div>
    <div className="contact-card"><span className="contact-icon"><Icon name="mail"/></span><div><small>EMAIL US</small><a href={`mailto:${email}`}>{email}</a></div></div>
    <div className="contact-card"><span className="contact-icon"><Icon name="pin"/></span><div><small>VISIT US</small><p>{address}</p></div></div>
    <div className="contact-actions"><a href={`tel:+91${phoneRitesh}`} className="button button-navy"><Icon name="phone" size={17}/> Call Ritesh</a><a href={`tel:+91${phoneSunil}`} className="button button-outline">Call Sunil</a><a href={`mailto:${email}`} className="button button-outline">Send Email <Icon name="arrow" size={16}/></a><a href={wa(phoneRitesh)} target="_blank" rel="noreferrer" className="button button-whatsapp"><span>◉</span> WhatsApp Us</a></div>
  </div><form className="contact-form" onSubmit={submit}><h3>Send us a message</h3><p>Share a few details and we’ll be ready to discuss your requirements.</p><div className="form-row"><label>Full Name<input name="name" placeholder="Your name" autoComplete="name" required minLength="2"/></label><label>Phone Number<input name="phone" placeholder="10-digit phone number" type="tel" autoComplete="tel" pattern="[0-9+() -]{8,15}" required title="Enter a valid phone number"/></label></div><div className="form-row"><label>Email Address<input name="email" placeholder="you@example.com" type="email" autoComplete="email" required/></label><label>Service Required<select name="service" defaultValue="" required><option value="" disabled>Select a service</option>{services.map(s=><option key={s.title}>{s.title}</option>)}</select></label></div><label>Message<textarea name="message" rows="4" placeholder="How can we help?" required minLength="10"/></label><button className="button button-teal form-submit" type="submit">Submit Enquiry <Icon name="arrow" size={18}/></button>{status && <p className="form-status" role="status">{status}</p>}<small className="form-note">Your details are not sent or stored by this website.</small></form></div>
  <div className="map-wrap"><iframe title="Map to LIFE CARE INDIA in Durga Vihar, Najafgarh" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=H.No.%20337%2C%20Durga%20Vihar%20Phase-1%2C%20Najafgarh%2C%20South%20West%20Delhi%20110043&t=&z=13&ie=UTF8&iwloc=&output=embed"/><a className="map-link" href="https://www.google.com/maps/search/?api=1&query=H.No.+337%2C+Durga+Vihar+Phase-1%2C+Najafgarh%2C+South+West+Delhi+110043" target="_blank" rel="noreferrer"><Icon name="pin" size={17}/> Get Directions <Icon name="arrow" size={15}/></a></div>
  </div></section>;
}

function Footer() {
 return <footer className="footer"><div className="container footer-main"><div className="footer-about"><Logo light/><p>Your partner in reliable solutions for facility and technical needs.</p><span className="footer-tag">Safety&nbsp; | &nbsp;Quality&nbsp; | &nbsp;Sustainability</span></div><div className="footer-links"><h3>Explore</h3><a href={pageHref('about')}>About Us</a><a href={pageHref('services')}>Our Services</a><a href={pageHref('why-us')}>Why Choose Us</a><a href={pageHref('contact')}>Contact Us</a></div><div className="footer-links"><h3>Our Services</h3>{services.slice(0,4).map(s=><a href={pageHref('services')} key={s.title}>{s.title}</a>)}</div><div className="footer-address"><h3>Contact</h3><a href={`tel:+91${phoneRitesh}`}>+91 {phoneRitesh}</a><a href={`tel:+91${phoneSunil}`}>+91 {phoneSunil}</a><a href={`mailto:${email}`}>{email}</a><p>{address}</p><span className="gst">GSTIN: 07HIYPD7671B1ZT</span></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} LIFE CARE INDIA. All rights reserved.</span><span>ISO 9001:2015 Certified Company</span></div></footer>;
}

function App() {
  useEffect(() => {
    const syncRoute = () => {
      const route = window.location.hash.replace(/^#\/?/, '');
      if (!route) {
        document.title = 'LIFE CARE INDIA | Facility & Technical Solutions';
        document.querySelector('meta[name="description"]')?.setAttribute('content', 'LIFE CARE INDIA provides integrated electrical, civil, mechanical, instrumentation, RO water purifier and facility management solutions in Delhi.');
        window.scrollTo({ top: 0, behavior: 'instant' });
        return;
      }
      const [title, description] = pageTitles[route] || [];
      if (title) {
        document.title = title;
        document.querySelector('meta[name="description"]')?.setAttribute('content', description);
      }
      const section = document.getElementById(route);
      if (section) requestAnimationFrame(() => section.scrollIntoView({ behavior: 'instant', block: 'start' }));
    };
    syncRoute();
    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);
  return <><Header/><main><Hero/><About/><Services/><WhyUs/><Certification/><Contact/></main><Footer/><a className="floating-wa" href={wa(phoneRitesh)} target="_blank" rel="noreferrer" aria-label="Chat with LIFE CARE INDIA on WhatsApp"><span>◉</span><b>Chat with us</b></a></>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);

