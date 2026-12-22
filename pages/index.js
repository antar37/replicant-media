import AsciiField from "components/AsciiField";
import Container from "components/Container";
import Magnetic from "components/Magnetic";
import Subscribe from "components/Subscribe";
import { projects } from "lib/portfolio.mjs";
import Link from "next/link";

function spotlight(e) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  el.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

export default function Home() {
  return (
    <Container>
      <Hero />
      <Marquee />
      <Services />
      <TrustSystems />
      <SelectedWork />
      <Manifesto />
      <Approach />
      <Contact />
    </Container>
  );
}

/* ---------- Hero ---------- */

function Hero() {
  return (
    <section
      id="top"
      className="relative px-5 md:px-10 max-w-[1440px] mx-auto pt-10 md:pt-16 pb-16 md:pb-24 overflow-hidden"
    >
      {/* Ambient ASCII watermark. */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none opacity-[0.22] mix-blend-multiply animate-fade"
        style={{ animationDelay: "0.1s", animationDuration: "1.8s" }}
      >
        <AsciiField
          text="REPLICANT"
          haloRadius={14}
          disruptionRate={3}
          className="w-full h-full"
        />
      </div>

      {/* Headline — no entrance animation: this is the LCP element, so it
          paints instantly. It names the offer; the paragraph adds who it is for. */}
      <h1 className="relative font-display font-black tracking-ultratight leading-[0.88] text-ink uppercase pointer-events-none text-[11.6vw] md:text-[10.5vw] xl:text-[9.25rem]">
        <span className="block">Websites, SEO &amp; Ads</span>
        <span className="block">
          that <span className="text-acid">make sense.</span>
        </span>
      </h1>

      <div className="relative grid md:grid-cols-12 gap-8 md:gap-12 mt-10 md:mt-14 items-end">
        <p
          className="md:col-span-7 text-base md:text-xl leading-relaxed text-ink font-mono max-w-2xl animate-rise pointer-events-none"
          style={{ animationDelay: "0.2s" }}
        >
          Replicant Media builds clear websites, measurable search and ads,
          and useful automations for owner-led service businesses.
        </p>
        <div
          className="md:col-span-5 flex flex-wrap items-center md:justify-end gap-5 md:gap-8 animate-rise"
          style={{ animationDelay: "0.3s" }}
        >
          <Magnetic strength={0.32} radius={140}>
            <Link href="/starthere" className="btn-acid">
              <span className="w-2 h-2 bg-bone block" aria-hidden />
              <span>Start a brief</span>
            </Link>
          </Magnetic>
          <a href="#services" className="brutal-link inline-flex items-center min-h-[44px] text-ink">
            See services
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- Marquee strip ---------- */

function Marquee() {
  const items = [
    "MARKETING SITES",
    "WEB APPS",
    "PROGRAMMATIC SEO",
    "TECHNICAL SEO",
    "LOCAL SEO",
    "GOOGLE ADS",
    "INTERNAL AUTOMATION",
    "CONVERSION DESIGN",
    "SCHEMA & STRUCTURED DATA",
    "CONTENT INFRASTRUCTURE",
    "REPORTING",
    "WORKFLOW AUTOMATION",
  ];
  const doubled = [...items, ...items];
  return (
    <div className="relative block w-full bg-bone-deep border-y-2 border-ink overflow-hidden text-left">
      <div className="marquee-track animate-marquee py-4 md:py-5 text-ink">
        {doubled.map((item, i) => (
          <span
            key={i}
            aria-hidden={i >= items.length ? true : undefined}
            className="font-display font-black text-3xl md:text-5xl uppercase tracking-ultratight px-6 md:px-8 flex items-center gap-6 md:gap-8 whitespace-nowrap leading-none"
          >
            {item}
            <span aria-hidden className="text-ink-muted text-2xl md:text-4xl">
              ✺
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}


/* ---------- Services ---------- */

function Services() {
  const services = [
    {
      verb: "Clarify",
      title: "Positioning & website strategy",
      lede: "We pin down what you sell, who it is for, and why a buyer should trust you before we touch the layout.",
      items: [
        "Offer and audience cleanup",
        "Homepage and landing page strategy",
        "Messaging that says the quiet part clearly",
        "Trust signals, proof, and calls to action",
        "Analytics and conversion foundations",
      ],
      links: [["How we plan websites", "/websites"]],
    },
    {
      verb: "Build",
      title: "Websites that produce leads",
      lede: "Fast, simple sites for service businesses that need fewer pretty abstractions and more qualified conversations.",
      items: [
        "Marketing sites and landing pages",
        "Service pages and local SEO structure",
        "Forms, CRM handoff, and tracking",
        "Performance and accessibility basics",
        "Clear ownership after launch",
      ],
      links: [["Websites", "/websites"]],
    },
    {
      verb: "Grow",
      title: "SEO, Google Ads & reporting",
      lede: "Search and paid acquisition with honest reporting: what is working, what is wasting money, and what to do next.",
      items: [
        "Technical SEO cleanup",
        "Local and service-area SEO",
        "Google Ads audits and rebuilds",
        "Lead tracking and call/form attribution",
        "Monthly decision reports",
      ],
      links: [
        ["SEO", "/seo"],
        ["Google Ads", "/google-ads"],
        ["Reporting", "/reporting"],
      ],
    },
    {
      verb: "Automate",
      title: "AI & operations systems",
      lede: "Practical automations for the boring parts: intake, follow-up, reporting, document handling, and internal workflows.",
      items: [
        "Lead intake and follow-up flows",
        "Dashboards and internal tools",
        "AI-assisted research and content ops",
        "Gmail, Sheets, CRM, and form integrations",
        "Guardrails so automations do not go feral",
      ],
      links: [["Automations", "/automations"]],
    },
  ];
  return (
    <section
      id="services"
      className="px-5 md:px-10 max-w-[1440px] mx-auto pt-28 md:pt-40"
    >
      <SectionHeader label="What we do" lines={["CLEAR", "PRACTICAL", "WORK."]} />
      <div className="mt-14 md:mt-20 grid md:grid-cols-2 xl:grid-cols-4 gap-px bg-ink/25 border-2 border-ink">
        {services.map((s) => (
          <ServiceCard key={s.verb} service={s} />
        ))}
      </div>
    </section>
  );
}

function ServiceCard({ service }) {
  return (
    <article
      onMouseMove={spotlight}
      className="flip-card p-7 md:p-9 lg:p-10 flex flex-col h-full"
    >
      <div
        aria-hidden
        className="font-display font-black tracking-ultratight leading-[0.84] text-6xl sm:text-7xl md:text-[5.4rem] xl:text-[4rem] uppercase"
      >
        {service.verb}
        <span className="flip-accent text-acid-deep">.</span>
      </div>
      <h3 className="mt-4 font-mono text-sm font-bold flip-mark">
        {service.title}
      </h3>
      <p className="mt-6 text-sm md:text-base leading-relaxed font-mono max-w-md">
        {service.lede}
      </p>
      <ul className="mt-8 pt-5 border-t-2 flip-rule space-y-2.5 text-sm font-mono list-disc pl-5 marker:text-acid-deep">
        {service.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="mt-auto pt-8 flex flex-wrap gap-x-6 gap-y-1">
        {service.links.map(([label, path]) => (
          <Link key={path} href={path} className="card-link">
            {label}
          </Link>
        ))}
      </div>
    </article>
  );
}

/* ---------- Trust systems ---------- */

function TrustSystems() {
  const systems = [
    ["Offer clarity", "Say what the business does, who it serves, why it is credible, and what the buyer should do next."],
    ["Lead path", "Connect pages, calls to action, intake forms, analytics, and follow-up so interest does not leak out of the system."],
    ["Search base", "Ship crawlable pages, metadata, schema, sitemap coverage, internal links, and performance basics before chasing volume."],
    ["Decision reporting", "Turn SEO, ads, forms, and traffic into plain-language next actions instead of mystery dashboards."],
  ];

  return (
    <section
      id="systems"
      className="px-5 md:px-10 max-w-[1440px] mx-auto pt-28 md:pt-40"
    >
      <SectionHeader label="Systems" />
      <div className="mt-8 md:mt-10 border-2 border-ink bg-ink/25">
        <div className="grid md:grid-cols-12 gap-px bg-ink/25">
          <div className="md:col-span-7 bg-bone p-7 md:p-10 lg:p-12">
            <h2 className="font-display font-black uppercase tracking-ultratight leading-[0.84] text-6xl md:text-[5.5rem] lg:text-[6.5rem] text-ink">
              Clear pages.
              <span className="block text-acid">Measurable paths.</span>
              Useful systems.
            </h2>
            <p className="mt-7 text-sm md:text-base leading-relaxed font-mono max-w-xl text-ink">
              Your website, SEO, ads, forms, reporting, and automations should work as one lead-generation system, not separate pieces of internet furniture.
            </p>
            <div className="mt-10">
              <Magnetic strength={0.25} radius={120}>
                <Link href="/starthere" className="btn-acid">
                  <span className="w-2 h-2 bg-bone block" aria-hidden />
                  <span>Start a brief</span>
                </Link>
              </Magnetic>
            </div>
          </div>
          <div className="md:col-span-5 bg-bone-soft p-7 md:p-10 lg:p-12">
            <p className="font-mono text-sm font-bold text-ink-muted">
              What gets checked before traffic
            </p>
            <ul className="mt-4">
              {systems.map(([label, body]) => (
                <li key={label} className="border-b-2 border-ink py-5 last:border-b-0">
                  <h3 className="font-display font-black uppercase tracking-brutal text-3xl leading-none text-ink">
                    {label}
                  </h3>
                  <p className="mt-3 font-mono text-sm leading-relaxed text-ink-soft">
                    {body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Selected work ---------- */

function SelectedWork() {
  return (
    <section className="px-5 md:px-10 max-w-[1440px] mx-auto pt-28 md:pt-40">
      <SectionHeader label="Selected projects" />
      <div className="mt-8 md:mt-10 flex flex-wrap items-end justify-between gap-6">
        <h2 className="font-display font-black uppercase tracking-ultratight leading-[0.86] text-[14vw] md:text-[8vw] lg:text-[7rem] text-ink">
          MADE <span className="text-acid">REAL.</span>
        </h2>
        <Link href="/work" className="brutal-link text-ink inline-flex items-center min-h-[44px]">
          See all work
        </Link>
      </div>
      <div className="mt-10 md:mt-14 grid md:grid-cols-2 gap-px border-2 border-ink bg-ink/25">
        {projects.slice(0, 2).map((project) => (
          <Link key={project.domain} href="/work" className="group bg-bone block min-w-0">
            <div className="aspect-[16/9] border-b-2 border-ink overflow-hidden bg-bone-deep">
              {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-sized WebP */}
              <img src={project.image} alt={`Homepage preview of ${project.name}`} loading="lazy" decoding="async" width="1200" height="834" className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.035]" />
            </div>
            <div className="p-6 md:p-8">
              <p className="font-mono text-xs text-acid font-bold">{project.category}</p>
              <h3 className="mt-3 font-display font-black uppercase tracking-ultratight leading-none text-4xl md:text-5xl text-ink">{project.name}</h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ---------- Manifesto ---------- */

function Manifesto() {
  return (
    <section className="px-5 md:px-10 max-w-[1440px] mx-auto pt-28 md:pt-40">
      <p className="md:ml-[25%] font-display font-black uppercase tracking-ultratight text-4xl md:text-7xl lg:text-[5.25rem] leading-[0.95] text-ink">
        Most marketing problems are clarity problems wearing nicer clothes.
        We make the business easier to understand, easier to find, and easier to run.
      </p>
    </section>
  );
}

/* ---------- Approach / principles ---------- */

function Approach() {
  const principles = [
    {
      title: "Say what you actually do",
      body: "The site should explain the business faster than the owner can over coffee. If it needs a philosophy page to make sense, it is not done.",
    },
    {
      title: "Useful beats impressive",
      body: "Sharp design matters, but the job is not to look expensive. The job is to help the right person trust you enough to start a conversation.",
    },
    {
      title: "Fix the funnel, not the vibes",
      body: "We care about forms, calls, rankings, cost per lead, follow-up, and whether anyone can tell what happened after launch.",
    },
    {
      title: "Automate after the process is real",
      body: "AI is useful when the workflow is already understood. We do not automate confusion; we clean it up first, then make the repeatable parts faster.",
    },
  ];
  return (
    <section
      id="approach"
      className="px-5 md:px-10 max-w-[1440px] mx-auto pt-28 md:pt-40"
    >
      <SectionHeader label="How we work" lines={["NO", "FOG MACHINE."]} />
      <div className="mt-14 md:mt-20 grid md:grid-cols-2 gap-px bg-ink/25 border-2 border-ink">
        {principles.map((p) => (
          <div
            key={p.title}
            onMouseMove={spotlight}
            className="flip-card p-7 md:p-10 lg:p-12"
          >
            <h3 className="font-display font-black uppercase tracking-ultratight text-4xl md:text-[2.75rem] lg:text-[3.25rem] leading-[0.95]">
              {p.title}
            </h3>
            <p className="mt-5 text-sm md:text-base leading-relaxed font-mono max-w-xl">
              {p.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- Contact ---------- */

function Contact() {
  return (
    <section
      id="contact"
      className="px-5 md:px-10 max-w-[1440px] mx-auto pt-28 md:pt-40"
    >
      <SectionHeader label="Start here" lines={["WHAT IS", "STUCK?"]} />
      <div className="mt-14 md:mt-20 grid md:grid-cols-12 gap-10 md:gap-16">
        <div className="md:col-span-5">
          <p className="text-base md:text-lg text-ink leading-relaxed font-mono max-w-md">
            Send the messy version: the site that no longer explains the
            business, the ads that spend without proof, the SEO problem, or the
            workflow everyone keeps doing by hand.
          </p>
          <dl className="mt-10 font-mono text-sm text-ink-muted border-t-2 border-ink">
            <ContactRow label="Email">
              <a
                href="mailto:alex@replicant.media"
                className="text-ink hover:text-acid-deep transition-colors"
              >
                alex@replicant.media
              </a>
            </ContactRow>
            <ContactRow label="Engagements">
              <span className="text-ink">2–12 weeks</span>
            </ContactRow>
            <ContactRow label="Based">
              <span className="text-ink">Querétaro, Mexico + remote</span>
            </ContactRow>
          </dl>
        </div>
        <div className="md:col-span-7 border-2 border-ink bg-bone p-6 md:p-10">
          <Subscribe />
        </div>
      </div>
    </section>
  );
}

function ContactRow({ label, children }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b-2 border-ink py-4">
      <dt>{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

/* ---------- Section header ---------- */

function SectionHeader({ label, lines }) {
  return (
    <div>
      <div className="flex items-center gap-6 font-mono text-sm text-ink-muted font-bold">
        <span>{label}</span>
        <span className="flex-1 h-[2px] bg-ink/40" aria-hidden />
      </div>
      {lines && (
        <h2 className="mt-8 md:mt-10 font-display font-black uppercase tracking-ultratight leading-[0.86] text-[14vw] md:text-[8vw] lg:text-[7rem] text-ink max-w-[16ch]">
          {lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
      )}
    </div>
  );
}
