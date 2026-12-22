import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Cursor from "./Cursor";

export default function Container(props) {
  const { children, ...customMeta } = props;
  const router = useRouter();
  const meta = {
    title: "Replicant Media — websites, SEO, ads, and automations",
    description:
      "Replicant Media builds clear websites, SEO systems, paid acquisition, reporting, and practical automations for owner-led service businesses.",
    image: "https://replicant.media/static/og.png",
    type: "website",
    keywords: [
      "Replicant Media",
      "websites for service businesses",
      "SEO for service businesses",
      "Google Ads audits",
      "marketing reporting",
      "business automation",
    ],
    structuredData: [],
    robots: "index, follow",
    ...customMeta,
  };
  const cleanPath = meta.path || router.asPath.split("?")[0].split("#")[0] || "/";
  const url = `https://replicant.media${cleanPath === "/" ? "/" : cleanPath}`;

  return (
    <>
      <Head>
        <title>{meta.title}</title>
        <meta name="robots" content={meta.robots} />
        <meta name="description" content={meta.description} />
        <meta name="keywords" content={meta.keywords.join(", ")} />
        <link rel="canonical" href={url} />
        <meta property="og:url" content={url} />
        <meta property="og:type" content={meta.type} />
        <meta property="og:site_name" content="Replicant Media" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:title" content={meta.title} />
        <meta property="og:description" content={meta.description} />
        <meta property="og:image" content={meta.image} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Replicant Media — websites, SEO, ads, and automations." />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={meta.title} />
        <meta name="twitter:description" content={meta.description} />
        <meta name="twitter:image" content={meta.image} />
        <meta name="twitter:image:alt" content="Replicant Media — websites, SEO, ads, and automations." />
        {meta.structuredData.map((schema, index) => (
          <script
            key={`structured-data-${index}`}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
      </Head>
      <a href="#main" className="skip-nav">
        Skip to content
      </a>
      <Cursor />
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  );
}

const NAV = [
  ["Websites", "/websites", "hidden md:inline-flex"],
  ["SEO", "/seo", "hidden sm:inline-flex"],
  ["Google Ads", "/google-ads", "hidden md:inline-flex"],
  ["Work", "/work", "hidden sm:inline-flex"],
];

const FOOTER = [
  [
    "Services",
    [
      ["Websites", "/websites"],
      ["SEO", "/seo"],
      ["Google Ads", "/google-ads"],
      ["Reporting", "/reporting"],
      ["Automations", "/automations"],
    ],
  ],
  [
    "Studio",
    [
      ["Work", "/work"],
      ["Systems", "/#systems"],
      ["Approach", "/#approach"],
      ["Start a brief", "/starthere"],
    ],
  ],
];

function Logo({ size, className }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- small inline SVG mark
    <img src="/static/logo.svg" alt="" width={size} height={size} className={className} />
  );
}

function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-30 transition-[background,border] duration-200 ${
        scrolled
          ? "bg-bone/95 backdrop-blur-sm border-b-2 border-ink"
          : "bg-transparent border-b-2 border-transparent"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 h-14 md:h-16 flex items-center justify-between">
        <Link
          href="/"
          className="group inline-flex items-center gap-3 text-ink"
          aria-label="Replicant Media home"
        >
          <Logo
            size={34}
            className="h-8 w-8 md:h-9 md:w-9 rounded-[10px] border border-ink/25 bg-black transition-transform group-hover:scale-105"
          />
          <span className="font-display font-black text-2xl md:text-[28px] tracking-ultratight leading-none uppercase">
            Replicant
            <span className="max-[359px]:hidden">
              <span className="text-ink-muted">/</span>
              <span className="text-ink-muted text-sm align-top tracking-wider">
                MEDIA
              </span>
            </span>
          </span>
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1 md:gap-2">
          {NAV.map(([label, href, show]) => (
            <Link
              key={href}
              href={href}
              className={`${show} items-center px-3 min-h-[44px] font-mono text-[13px] font-bold text-ink hover:bg-ink hover:text-bone transition-colors`}
            >
              {label}
            </Link>
          ))}
          <Link href="/starthere" className="btn-ink ml-2">
            Start a brief
          </Link>
        </nav>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t-2 border-ink mt-32 md:mt-40 bg-bone">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 py-12 md:py-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10">
          <div>
            <div className="flex items-center gap-4">
              <Logo
                size={64}
                className="h-14 w-14 md:h-16 md:w-16 rounded-[18px] border border-ink/25 bg-black"
              />
              <div className="font-display font-black text-5xl md:text-7xl tracking-ultratight leading-none uppercase text-ink">
                Replicant Media
              </div>
            </div>
            <p className="mt-4 font-mono text-sm text-ink-muted">
              Websites, SEO, ads &amp; automations for service businesses.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-10 gap-y-6 font-mono text-sm">
            {FOOTER.map(([heading, links]) => (
              <div key={heading}>
                <div className="text-ink-muted">{heading}</div>
                <ul className="mt-2 text-ink font-bold">
                  {links.map(([label, href]) => (
                    <li key={href}>
                      <Link href={href} className="inline-flex items-center min-h-[44px] hover:text-acid-deep transition-colors">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <div className="text-ink-muted">Email</div>
              <a
                href="mailto:alex@replicant.media"
                className="mt-2 inline-flex items-center min-h-[44px] text-ink font-bold hover:text-acid-deep transition-colors"
              >
                alex@replicant.media
              </a>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t-2 border-ink font-mono text-xs text-ink-muted">
          © {new Date().getFullYear()} Replicant Media. Built in public, shipped carefully.
        </div>
      </div>
    </footer>
  );
}
