"use client";

/* eslint-disable @next/next/no-img-element */

import { FormEvent, useEffect, useMemo, useState } from "react";

type TeamMember = {
  name: string;
  role: string;
  image: string;
  bio?: string[];
};

const services = [
  {
    icon: "shield",
    label: "Managed IT Services",
    copy: "Day-to-day technology leadership and support designed around county government and community banking operations.",
  },
  {
    icon: "lock",
    label: "CJIS & Election Cybersecurity",
    copy: "Security-first guidance for regulated environments, law enforcement systems, elections, and critical public services.",
  },
  {
    icon: "headset",
    label: "Helpdesk",
    copy: "Responsive, relationship-driven support from technicians who understand your users, offices, and operational priorities.",
  },
  {
    icon: "network",
    label: "Hardware & Network Support",
    copy: "PCs, servers, cabling, switching, routing, wireless, and firewalls maintained as one reliable technology foundation.",
  },
  {
    icon: "compass",
    label: "Consulting",
    copy: "Clear technology planning, project delivery, budgeting, and vendor coordination without unnecessary complexity.",
  },
];

const supportActions = [
  {
    icon: "remote",
    title: "Remote Support",
    copy: "Start a secure BeyondTrust session only when requested by a Goldsmith Solutions employee.",
    href: "https://connect.goldsmithsolutions.com/",
    cta: "Open secure support",
  },
  {
    icon: "portal",
    title: "Client Portal",
    copy: "Access your customer portal for service information and active support resources.",
    href: "http://goldsmithsolutions.itclientportal.com/",
    cta: "Open client portal",
  },
];

const destructionSteps = [
  "We document the entire process from removal, to storage, to destruction.",
  "The data destruction process is carried out at the customer site.",
  "The customer can be present to witness data destruction.",
  "We provide a certificate of destruction along with photos in a ticket that is archived for no less than seven years.",
  "Our equipment meets U.S. Department of Defense and Defense Security Services requirements for sanitizing unclassified data. It also meets NSA Listed standards and includes degaussing along with physical destruction.",
  "Pieces of destroyed drives are recycled or disposed of after the process is completed.",
];

const equipmentProcess = [
  "Computers are removed from production and moved to secure IT storage at the customer site.",
  "Hard drives and memory cards are removed, labeled with a tracking tag, and stored securely at the customer site.",
  "A list of hardware and peripherals is sent to Commissioners Court for approval to dispose of the items.",
  "Once approved, hardware is sent to an authorized Dell Reconnect recycling facility in Abilene, Texas, where components are sorted for recycling.",
  "Hard drives and memory cards are retained for no less than 90 days and sometimes up to one year, depending on device and use.",
  "When drives are sent for destruction, a ticket is opened to document the process through completion.",
  "Drives are degaussed using a Proton T-1 and physically destroyed using a Proton PDS-100.",
  "Destroyed drive pieces are recycled or fully disposed of after the process is complete.",
];

const team: TeamMember[] = [
  {
    name: "Sam Goldsmith",
    role: "Founder, Principal & CTO",
    image: "/assets/team-sam.jpg",
    bio: [
      "Sam Goldsmith is the Founder, Principal & Chief Technology Officer at Goldsmith Solutions. Raised in rural West Texas, Goldsmith credits much of his success to growing up in his parents’ small business and to teachers who fostered his love for business, public speaking, and politics. He studied Information Systems and Telecommunications Management at DeVry University in Irving, Texas.",
      "Over the past 20 years, Goldsmith has emerged as a leader in his field and received a Texas Association of Counties Best Practice award for exceptional delivery of an Information Technology service in county government.",
      "Through his work, Goldsmith equips county governments and historic courthouses with technology solutions that help them make smarter decisions and more efficiently serve their citizens.",
      "In 2018, Goldsmith served in an advisory capacity for the 20-year review of the Texas Historic Courthouse Preservation Program. He has spoken statewide about the future of technology in county government, including at the Texas Historical Commission Real Places conference and the County Treasurers’ Association of Texas.",
      "Goldsmith grew up in Baird and has volunteered since 2014 to help restore his hometown’s historic 1929 courthouse for future generations.",
    ],
  },
  {
    name: "Drew Altom",
    role: "Finance Officer",
    image: "/assets/team-drew.jpg",
    bio: [
      "Drew Altom is the Operations & Finance Officer for Goldsmith Solutions. He joined the team in July 2019 in a part-time Operations role and added Finance responsibilities when moving to full time in January 2020.",
      "Altom grew up in Abilene, Texas, and earned a BBA in Accounting from Hardin-Simmons University. His experience includes work as an Associate Pastor, Senior Staff Accountant, and 14 years with LifeWay Christian Stores in store, market, district, and operations leadership roles.",
      "Altom and his wife have four children. He enjoys running and has completed several half marathons and 10Ks.",
    ],
  },
  {
    name: "Molly Jackson",
    role: "Administrative Support",
    image: "/assets/team-molly.jpg",
    bio: [
      "Molly Jackson brings over ten years of experience in local government, where she built a strong foundation in public service, organization, and attention to detail. Her work is guided by clear communication, reliability, and a commitment to supporting both teams and the communities they serve.",
      "Outside of work, Molly is deeply committed to her family and to the care of the farm animals she and her husband maintain. She enjoys trail riding with her horses, photography, kayaking, biking, and hiking.",
    ],
  },
  {
    name: "Randell Maberry",
    role: "Senior Support Engineer I",
    image: "/assets/team-randell.jpg",
    bio: [
      "Randell Maberry brings 12 years of Information Technology knowledge in Texas local government to his duties as Senior Support Engineer I. He previously served as technical director at Miles ISD.",
      "Maberry was born and raised north of Abilene in Hamlin, Texas. He attended Angelo State University and earned his bachelor’s degree.",
      "Maberry lives in Abilene with his wife and two daughters. In his free time, he enjoys working out, running, movies, and sporting events.",
    ],
  },
  {
    name: "Chance Mooney",
    role: "Support Engineer I",
    image: "/assets/team-chance.jpg",
    bio: [
      "Chance Mooney joined Goldsmith Solutions in March 2023. He grew up in Early, Texas, earned a Bachelor of Science at Tarleton State University, and completed a Master of Bioengineering at Rice University.",
      "Before joining Goldsmith Solutions, Chance spent 10 years at Apollo Computers providing computer and network service to businesses across Central Texas.",
      "Chance enjoys time with family and animals in Early. His spare time goes to cooking, reading, movies, and electronics.",
    ],
  },
  { name: "Namir Rebollar", role: "Network Engineer I", image: "/assets/team-namir.jpg" },
  { name: "Kevin Davis", role: "Infrastructure Support Technician", image: "/assets/team-kevin.jpg" },
  { name: "Brigg Sears", role: "Support Technician", image: "/assets/team-brigg.jpg" },
  { name: "Steve Wolaver", role: "VP, Information Technology", image: "/assets/team-steve.jpg" },
  {
    name: "David Sons",
    role: "Customer Success Manager",
    image: "/assets/team-david.jpg",
    bio: [
      "David Sons is the Customer Success Manager for Goldsmith Solutions and joined the team in November 2022. He was raised in Sanger, Texas, earned a BBA in Strategic Management from the University of North Texas, and now lives with his family in Cross Plains.",
      "Sons worked in education for 27 years, including 24 years with Education Service Center Region 11 in Fort Worth, where he served as Director of Technology and MIS.",
      "Sons and his wife Dana have six children. They enjoy serving in church, playing bluegrass music, and working with animals on their rural Callahan County property.",
    ],
  },
  { name: "Angie Campbell", role: "Administrative Support, Special Projects", image: "/assets/team-angie.png" },
  { name: "John Beam", role: "Senior Systems Engineer", image: "/assets/team-john.jpg" },
  {
    name: "Trent Brockington",
    role: "Network Engineer I",
    image: "/assets/team-trent.jpg",
    bio: [
      "Trent Brockington joined the Goldsmith Solutions team with more than 20 years of experience in Information Technology. Trent served in the United States Marine Corps for 10 years.",
      "With broad experience across networking, servers, and related systems, he takes pride in building strong customer relationships.",
    ],
  },
  {
    name: "Jeremy Gillard",
    role: "Support Technician",
    image: "/assets/team-jeremy.jpg",
    bio: [
      "Jeremy Gillard came to Goldsmith Solutions in 2023 with more than 25 years in the IT field. He brings wide knowledge of computer systems, networking, and customer service.",
      "His previous roles include Network Administrator for Brownwood ISD and systems analyst work for companies including Raytheon, General Dynamics, and Lockheed Martin.",
      "Outside work, Jeremy enjoys fishing with his wife and spending time with his grandchildren.",
    ],
  },
  {
    name: "Kollin Davis",
    role: "Support Technician",
    image: "/assets/team-kollin.jpg",
    bio: [
      "Kollin Davis joined Goldsmith Solutions while attending Abilene Christian University. He graduated in 2024 with a bachelor’s degree in business administration and is now pursuing a master’s degree.",
      "Alongside his IT work and schooling, Kollin enjoys managing landscaping projects that contribute to the beautification of his hometown. He is also passionate about watching and playing sports.",
    ],
  },
];

const partners = [
  ["Accu-Tech", "/assets/partner-01.png"],
  ["APC by Schneider Electric", "/assets/partner-02.png"],
  ["Apple", "/assets/partner-03.jpg"],
  ["ADTRAN", "/assets/partner-04.png"],
  ["Adobe", "/assets/partner-05.png"],
  ["8x8", "/assets/partner-06.png"],
  ["AT&T", "/assets/partner-07.png"],
  ["Amazon Web Services", "/assets/partner-08.png"],
  ["Autotask", "/assets/partner-09.jpg"],
  ["BIS Consulting", "/assets/partner-10.png"],
  ["Brother", "/assets/partner-11.png"],
  ["Belkin", "/assets/partner-12.png"],
  ["Cisco", "/assets/partner-13.png"],
  ["Conterra Networks", "/assets/partner-14.png"],
  ["Texas corrections association", "/assets/partner-15.jpg"],
  ["Cradlepoint", "/assets/partner-16.png"],
  ["ControlScan", "/assets/partner-17.png"],
  ["CSI", "/assets/partner-18.jpg"],
  ["City Tele-Coin", "/assets/partner-19.png"],
  ["Datto", "/assets/partner-20.jpg"],
  ["Faronics", "/assets/partner-21.jpg"],
  ["Dell EMC", "/assets/partner-22.png"],
  ["DISH", "/assets/partner-23.png"],
  ["Financial Intelligence", "/assets/partner-24.png"],
  ["Finastra", "/assets/partner-25.png"],
] as const;

const recyclingImages = [
  "/assets/recycle-1.jpg", "/assets/recycle-2.jpg", "/assets/recycle-3.jpg",
  "/assets/recycle-4.jpg", "/assets/recycle-5.png", "/assets/recycle-6.jpg",
  "/assets/recycle-7.jpg", "/assets/recycle-8.jpg", "/assets/recycle-9.jpg",
];

const navItems = [
  { id: "home", label: "Home", icon: "home" },
  { id: "solutions", label: "Solutions", icon: "network" },
  { id: "support", label: "Support", icon: "headset" },
  { id: "team", label: "Team", icon: "people" },
  { id: "contact", label: "Contact", icon: "send" },
];

function Icon({ name }: { name: string }) {
  const common = {
    width: 24, height: 24, viewBox: "0 0 24 24", fill: "none",
    stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const, "aria-hidden": true,
  };
  switch (name) {
    case "shield": return <svg {...common}><path d="M12 3 4.8 6v5.4c0 4.4 2.9 7.7 7.2 9.6 4.3-1.9 7.2-5.2 7.2-9.6V6L12 3Z"/><path d="m8.8 12 2 2 4.5-4.5"/></svg>;
    case "lock": return <svg {...common}><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8.5 10V7.5a3.5 3.5 0 0 1 7 0V10"/><path d="M12 14v3"/></svg>;
    case "headset": return <svg {...common}><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><path d="M4 14a2 2 0 0 1 2-2h1v7H6a2 2 0 0 1-2-2v-3ZM20 14a2 2 0 0 0-2-2h-1v7h1a2 2 0 0 0 2-2v-3ZM17 19c-1 1.3-2.7 2-5 2"/></svg>;
    case "network": return <svg {...common}><rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-2h12v2"/></svg>;
    case "compass": return <svg {...common}><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z"/></svg>;
    case "remote": return <svg {...common}><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4M8.5 10.5l2.2 2.2 4.8-4.8"/></svg>;
    case "portal": return <svg {...common}><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 9h8M8 13h5M8 17h3"/></svg>;
    case "home": return <svg {...common}><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10M9 20v-6h6v6"/></svg>;
    case "people": return <svg {...common}><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5.5a3 3 0 0 1 0 5.8M17 14a5 5 0 0 1 4 4.9V20"/></svg>;
    case "send": return <svg {...common}><path d="m21 3-7.5 18-3.8-7.7L2 9.5 21 3Z"/><path d="M9.7 13.3 21 3"/></svg>;
    case "phone": return <svg {...common}><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3 5.2 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L9 11a16 16 0 0 0 4 4l1.3-1.2a2 2 0 0 1 2.1-.5c.9.4 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z"/></svg>;
    case "arrow": return <svg {...common}><path d="M5 12h14M13 6l6 6-6 6"/></svg>;
    case "search": return <svg {...common}><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>;
    case "close": return <svg {...common}><path d="m6 6 12 12M18 6 6 18"/></svg>;
    default: return <svg {...common}><circle cx="12" cy="12" r="9"/></svg>;
  }
}

export default function Home() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [teamQuery, setTeamQuery] = useState("");
  const [activeSection, setActiveSection] = useState("home");
  const [contactStatus, setContactStatus] = useState("");
  const filteredTeam = useMemo(() => {
    const query = teamQuery.trim().toLowerCase();
    if (!query) return team;
    return team.filter((member) => (member.name + " " + member.role).toLowerCase().includes(query));
  }, [teamQuery]);

  useEffect(() => {
    const updateScroll = () => {
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      document.documentElement.style.setProperty("--scroll-progress", String(Math.min(window.scrollY / max, 1)));
      document.documentElement.style.setProperty("--parallax-slow", window.scrollY * -0.035 + "px");
      document.documentElement.style.setProperty("--parallax-fast", window.scrollY * -0.075 + "px");
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    const handleAnchorClick = (event: MouseEvent) => {
      const origin = event.target instanceof Element ? event.target : null;
      const anchor = origin?.closest<HTMLAnchorElement>('a[href^="#"]');
      const id = anchor?.getAttribute("href")?.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!anchor || !target) return;
      event.preventDefault();
      const destination = Math.max(
        0,
        target.getBoundingClientRect().top + window.scrollY - 82,
      );
      history.replaceState(null, "", "#" + id);
      window.scrollTo(0, destination);
    };
    document.addEventListener("click", handleAnchorClick);
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add("in-view"); });
    }, { threshold: 0.12 });
    document.querySelectorAll("[data-reveal]").forEach((node) => revealObserver.observe(node));
    const sectionObserver = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible?.target.id) setActiveSection(visible.target.id);
    }, { rootMargin: "-25% 0px -60%", threshold: [0.05, 0.2, 0.5] });
    navItems.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) sectionObserver.observe(section);
    });
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    return () => {
      window.removeEventListener("scroll", updateScroll);
      document.removeEventListener("click", handleAnchorClick);
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") setSelectedMember(null); };
    window.addEventListener("keydown", onKeyDown);
    document.body.classList.toggle("modal-open", Boolean(selectedMember));
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("modal-open");
    };
  }, [selectedMember]);

  function handleContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "");
    const email = String(form.get("email") || "");
    const subject = String(form.get("subject") || "Website inquiry");
    const message = String(form.get("message") || "");
    const body = "Name: " + name + "\nEmail: " + email + "\n\n" + message;
    setContactStatus("Opening your email app with this message prepared.");
    window.location.href = "mailto:email@goldsmithsolutions.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }

  return (
    <div className="site-shell">
      <div className="scroll-progress" aria-hidden="true" />
      <div className="ambient-field" aria-hidden="true">
        <div className="ambient-grid" />
        <div className="ambient-orb orb-one" />
        <div className="ambient-orb orb-two" />
        <div className="scan-line" />
      </div>

      <header className="app-header">
        <a className="brand-lockup" href="#home" aria-label="Goldsmith Solutions home">
          <img src="/assets/brand-logo.png" alt="Goldsmith Solutions" width="287" height="92" />
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#solutions">Solutions</a><a href="#support">Support</a><a href="#team">Team</a><a href="#about">About</a><a href="#contact">Contact</a>
        </nav>
        <a className="header-support" href="#support"><span className="status-dot" />Get support</a>
      </header>

      <main>
        <section className="hero section-shell" id="home">
          <div className="hero-copy" data-reveal>
            <p className="eyebrow"><span>Texas county technology</span><span className="eyebrow-line" /></p>
            <h1>Simple. Secure.<br /><span>Ready for what’s next.</span></h1>
            <p className="hero-lede">Managed IT, cybersecurity, helpdesk, infrastructure, and consulting for county government and community banks across Texas.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#support">Get support <Icon name="arrow" /></a>
              <a className="button button-ghost" href="#solutions">Explore solutions</a>
            </div>
            <div className="trust-row" aria-label="Service highlights">
              <span><b>24/7/365</b> coverage</span><span><b>20+ years</b> serving counties</span><span><b>Texas</b> focused</span>
            </div>
          </div>
          <div className="hero-visual" data-reveal>
            <div className="signal-card">
              <div className="signal-rings"><span className="ring ring-one" /><span className="ring ring-two" /><span className="ring ring-three" /></div>
              <div className="signal-core"><small>GS // TX</small><strong>ONLINE</strong><span>Secure county operations</span></div>
              <span className="orbit-tag tag-cjis">CJIS</span><span className="orbit-tag tag-election">ELECTION</span><span className="orbit-tag tag-network">NETWORK</span>
            </div>
            <div className="live-card live-card-one"><span className="status-dot" />Systems monitored</div>
            <div className="live-card live-card-two"><b>150+</b><span>years in IT</span></div>
          </div>
        </section>

        <section className="mission-strip" aria-label="Company mission">
          <div className="section-shell mission-grid" data-reveal>
            <p className="section-number">01 / MISSION</p>
            <blockquote>We know technology. More importantly, we know your <em>operations, challenges, and regulatory environment.</em></blockquote>
            <p>Goldsmith Solutions is a managed IT service provider serving the Austin, Dallas, and Abilene areas. We design, develop, implement, and support technology for county government and community banks.</p>
          </div>
        </section>

        <section className="content-section section-shell" id="solutions">
          <div className="section-heading" data-reveal>
            <div><p className="section-number">02 / SOLUTIONS</p><h2>One partner.<br />Your entire technology foundation.</h2></div>
            <p>Turn-key solutions built to be secure, reliable, scalable, and simple to support long after the initial project is complete.</p>
          </div>
          <div className="service-grid">
            {services.map((service, index) => (
              <article className="service-card" data-reveal key={service.label}>
                <div className="card-topline"><span className="icon-shell"><Icon name={service.icon} /></span><span className="card-index">0{index + 1}</span></div>
                <h3>{service.label}</h3><p>{service.copy}</p><span className="card-glow" />
              </article>
            ))}
          </div>
          <div className="partner-panel" data-reveal>
            <div className="partner-copy"><p className="eyebrow">TECHNOLOGY ECOSYSTEM</p><h3>Industry leaders, integrated for the public sector.</h3></div>
            <div className="partner-rail" aria-label="Technology partners"><div className="partner-track">
              {[...partners, ...partners].map(([name, image], index) => (
                <div className="partner-logo" key={name + index} aria-hidden={index >= partners.length}><img src={image} alt={index < partners.length ? name : ""} loading="lazy" /></div>
              ))}
            </div></div>
            <p className="fine-print">Third-party trademarks are the property of their respective owners. Use of the word “partner” does not imply a legal partnership relationship.</p>
          </div>
        </section>

        <section className="support-section" id="support">
          <div className="section-shell support-inner">
            <div className="support-intro" data-reveal>
              <p className="section-number">03 / SUPPORT</p><h2>Help is always close.</h2>
              <p>Reach the right support resource quickly, whether you are at a courthouse, jail, dispatch center, election office, bank, or remote location.</p>
              <a className="after-hours" href="tel:+18004483153"><Icon name="phone" /><span><small>After-hours support</small><b>800.448.3153 · Option 1</b></span></a>
            </div>
            <div className="support-cards">
              {supportActions.map((action) => (
                <a className="support-card" href={action.href} target="_blank" rel="noreferrer" key={action.title} data-reveal>
                  <span className="icon-shell large"><Icon name={action.icon} /></span><h3>{action.title}</h3><p>{action.copy}</p><span className="text-link">{action.cta} <Icon name="arrow" /></span>
                </a>
              ))}
            </div>
            <div className="security-notice" data-reveal><Icon name="shield" /><p><b>Remote access safety:</b> If you are contacted and are ever unsure whether you should allow access, call 800.448.3153 and ask to be connected to the technician working your issue. The secure portal supports FIPS 140-2 and FBI CJIS Security Policy requirements.</p></div>
          </div>
        </section>

        <section className="content-section section-shell">
          <div className="split-heading" data-reveal>
            <div><p className="section-number">04 / DATA LIFECYCLE</p><h2>Secure through the final byte.</h2></div>
            <div><p>Onsite secure data destruction with documented chain of custody, witnessed destruction, and archived certificates.</p>
              <div className="compliance-tags">{["NIST", "CJIS", "FACTA", "HIPAA", "GLBA", "PCI DSS", "GDPR"].map((tag) => <span key={tag}>{tag}</span>)}</div>
            </div>
          </div>
          <div className="timeline">{destructionSteps.map((step, index) => <article className="timeline-step" data-reveal key={step}><span>{String(index + 1).padStart(2, "0")}</span><p>{step}</p></article>)}</div>
          <div className="tips-note" data-reveal><b>Available through a TIPS Interlocal Purchasing Agreement.</b><span>TIPS pricing and volume discounts are available upon request.</span></div>
        </section>

        <section className="recycling-section">
          <div className="section-shell recycling-layout">
            <div className="recycling-copy" data-reveal>
              <p className="section-number">05 / RECYCLING TECH</p><h2>One piece of tech at a time.</h2>
              <p>Goldsmith Solutions helps organizations declutter and dispose of technology safely and securely while supporting local employment through Goodwill Industries and the Dell Reconnect program.</p>
              <div className="recycling-logos"><img src="/assets/recycle-dell-2.png" alt="Dell Reconnect program" loading="lazy" /><img src="/assets/recycle-dell.png" alt="Technology recycling partners" loading="lazy" /></div>
              <a className="button button-ghost" href="#contact">Plan a recycling project</a>
            </div>
            <div className="recycling-gallery" aria-label="Technology recycling gallery" data-reveal>
              {recyclingImages.map((image, index) => <img src={image} alt={"Technology recycling project " + (index + 1)} loading="lazy" width="600" height="600" key={image} />)}
            </div>
          </div>
        </section>

        <section className="privacy-project section-shell" data-reveal>
          <div className="privacy-icon"><Icon name="lock" /></div>
          <div><p className="section-number">PROJECT PORTFOLIO</p><h2>Results shared responsibly.</h2><p>Due to security and organizational privacy, Goldsmith Solutions no longer publishes project details online. We are happy to review our project portfolio directly with prospective customers.</p></div>
          <a className="button button-ghost" href="#contact">Request a conversation</a>
        </section>

        <section className="content-section section-shell" id="team">
          <div className="team-heading" data-reveal>
            <div><p className="section-number">06 / OUR TEAM</p><h2>Technologists who know public service.</h2></div>
            <p>Our team partners with customers to support technology systems and improve the services they provide, day in and day out.</p>
          </div>
          <label className="team-search" data-reveal><Icon name="search" /><span className="sr-only">Search the team</span>
            <input type="search" placeholder="Search by name or role" value={teamQuery} onChange={(event) => setTeamQuery(event.target.value)} />
            <span>{filteredTeam.length} people</span>
          </label>
          <div className="team-grid">
            {filteredTeam.map((member) => (
              <button className="team-card" onClick={() => setSelectedMember(member)} key={member.name} data-reveal aria-label={"View " + member.name + " profile"}>
                <img src={member.image} alt={member.name} loading="lazy" width="640" height="640" /><span className="team-overlay" />
                <span className="team-meta"><strong>{member.name}</strong><small>{member.role}</small></span><span className="team-arrow"><Icon name="arrow" /></span>
              </button>
            ))}
          </div>
          <div className="join-card" data-reveal><div><p className="eyebrow">JOIN THE GOLDSMITH TEAM</p><h3>Like technology. Love the customers we serve.</h3></div><a className="button button-primary" href="mailto:email@goldsmithsolutions.com?subject=Goldsmith%20Solutions%20Resume">Send your resume</a></div>
        </section>

        <section className="anniversary-section" id="about">
          <div className="section-shell anniversary-grid">
            <div className="anniversary-art" data-reveal><img src="/assets/anniversary.png" alt="Goldsmith Solutions celebrates more than 20 years serving Texas" loading="lazy" /><span className="year-badge"><b>20+</b><small>years</small></span></div>
            <div className="anniversary-copy" data-reveal>
              <p className="section-number">07 / OUR STORY</p><h2>Texans serving Texans.</h2>
              <p>Starting small with a big idea has expanded our team and footprint across Texas. In May 2025, Goldsmith Solutions reached 20 years of serving county government, building partnerships based on expertise, trust, and hard work.</p>
              <div className="experience-stats"><div><b>150+</b><span>combined years in IT</span></div><div><b>120+</b><span>combined years in government</span></div><div><b>24/7</b><span>customers rely on us</span></div></div>
              <blockquote>“We love our Goldsmith family and are blessed to have you. Many blessings to you and your staff in the years to come.”<cite>County & District Clerk, Texas</cite></blockquote>
            </div>
          </div>
        </section>

        <section className="community-section section-shell">
          <div className="community-image" data-reveal><img src="/assets/community.jpg" alt="Goldsmith Solutions community involvement across Texas" loading="lazy" /></div>
          <div className="community-copy" data-reveal>
            <p className="section-number">08 / COMMUNITY</p><h2>Make the best better.</h2><p>A motto at the core of everything we do. Goldsmith Solutions is proud to be involved in the communities we serve.</p>
            <div className="passion-list"><span>Historical Preservation</span><span>Supporting Public Safety</span><span>Youth Baseball</span><span>Community Building</span></div>
            <p className="community-note">Families with young children are encouraged to help them make the best better through their local 4-H club.</p>
            <a className="text-link" href="https://4-h.org/" target="_blank" rel="noreferrer">Visit 4-H <Icon name="arrow" /></a>
          </div>
        </section>

        <section className="more-section section-shell">
          <div className="section-heading compact" data-reveal><div><p className="section-number">09 / MORE</p><h2>Every current resource, one place.</h2></div></div>
          <div className="accordion-list" data-reveal>
            <details><summary><span>Computer equipment destruction process</span><Icon name="arrow" /></summary><ol>{equipmentProcess.map((step) => <li key={step}>{step}</li>)}</ol></details>
            <details><summary><span>Future county government customers</span><Icon name="arrow" /></summary><p>Goldsmith Solutions is a managed Information Technology service provider for county governments across Texas. Contact us to discuss goals that make county IT secure, simple, and supportable now and in the future.</p></details>
            <details><summary><span>Conference exhibit and giveaway</span><Icon name="arrow" /></summary><p>Conference visitors can use the current exhibit form to enter the event giveaway and request follow-up regarding county technology needs.</p><a className="text-link" href="https://www.goldsmithsolutions.com/exhibit" target="_blank" rel="noreferrer">Open exhibit form <Icon name="arrow" /></a></details>
            <details><summary><span>Verification resource</span><Icon name="arrow" /></summary><p>The existing Goldsmith Solutions verification resource remains available online.</p><a className="text-link" href="https://www.goldsmithsolutions.com/verify" target="_blank" rel="noreferrer">Open verification page <Icon name="arrow" /></a></details>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-shell contact-grid">
            <div className="contact-copy" data-reveal>
              <p className="section-number">10 / CONTACT</p><h2>Let’s build what’s next for your organization.</h2><p>Tell us where technology is creating friction. We would love to learn about your goals and visit about the right next step.</p>
              <div className="contact-methods">
                <a href="tel:+18004483153"><small>Toll-free</small><b>800.448.3153</b></a><a href="tel:+19728200800"><small>Phone</small><b>972.820.0800</b></a>
                <a href="mailto:email@goldsmithsolutions.com"><small>Email</small><b>email@goldsmithsolutions.com</b></a><div><small>Mail</small><b>PO Box 224984<br />Dallas, TX 75222</b></div>
              </div>
              <p className="footprint">AUSTIN <span /> DALLAS <span /> ABILENE</p>
            </div>
            <form className="contact-form" onSubmit={handleContact} data-reveal>
              <div className="form-row"><label><span>Name</span><input name="name" autoComplete="name" required /></label><label><span>Email</span><input name="email" type="email" autoComplete="email" required /></label></div>
              <label><span>Subject</span><input name="subject" required /></label><label><span>How can we help?</span><textarea name="message" rows={5} required /></label>
              <button className="button button-primary" type="submit">Prepare message <Icon name="send" /></button>
              <p className="form-note">This securely opens your email app. No form data is stored by this website.</p><p className="sr-status" aria-live="polite">{contactStatus}</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="app-footer">
        <div className="section-shell footer-grid"><img src="/assets/brand-logo.png" alt="Goldsmith Solutions" width="287" height="92" /><p>Simple, secure, reliable technology for the organizations that serve Texas.</p><div><a href="https://www.facebook.com/goldsmithsolutions" target="_blank" rel="noreferrer">Facebook</a><a href="https://www.goldsmithsolutions.com/" target="_blank" rel="noreferrer">Original website</a></div></div>
        <div className="section-shell footer-bottom"><span>Copyright © 2019-2026 Goldsmith Solutions, LLC. All rights reserved.</span><span>Photo credits: Barry Jackson Photography · Micah Whitehead / blacklisted.tv</span></div>
      </footer>

      <nav className="bottom-nav" aria-label="Mobile navigation">
        {navItems.map((item) => <a href={"#" + item.id} className={activeSection === item.id ? "active" : ""} key={item.id}><Icon name={item.icon} /><span>{item.label}</span></a>)}
      </nav>

      {selectedMember && (
        <div className="modal-backdrop" onMouseDown={() => setSelectedMember(null)}>
          <article className="profile-modal" role="dialog" aria-modal="true" aria-labelledby="profile-name" onMouseDown={(event) => event.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedMember(null)} aria-label="Close profile"><Icon name="close" /></button>
            <img src={selectedMember.image} alt={selectedMember.name} width="640" height="640" />
            <div className="profile-content"><p className="section-number">TEAM PROFILE</p><h2 id="profile-name">{selectedMember.name}</h2><p className="profile-role">{selectedMember.role}</p>
              {selectedMember.bio ? selectedMember.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>) : <p>{selectedMember.name} is part of the Goldsmith Solutions team dedicated to providing simple, secure, and reliable technology service.</p>}
            </div>
          </article>
        </div>
      )}
    </div>
  );
}
