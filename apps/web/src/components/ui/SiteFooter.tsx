const COLUMNS = [
  {
    title: "Company",
    links: [
      { label: "The group", href: "/company" },
      { label: "Leadership", href: "/leadership" },
      { label: "President's message", href: "/president" },
      { label: "Quality & ISO 9001:2015", href: "/quality" },
      { label: "Awards & recognition", href: "/awards" },
      { label: "Corporate credentials", href: "/credentials" },
    ],
  },
  {
    title: "Capabilities",
    links: [
      { label: "Solutions", href: "/solutions" },
      { label: "Businesses", href: "/businesses" },
      { label: "Products", href: "/products" },
      { label: "How we deliver", href: "/how-we-deliver" },
      { label: "SCOTIA", href: "/scotia" },
      { label: "Cloud", href: "/cloud" },
    ],
  },
  {
    title: "Evidence",
    links: [
      { label: "Case studies", href: "/case-studies" },
      { label: "Client references", href: "/clients" },
      { label: "Partners", href: "/partners" },
      { label: "Industries", href: "/industries" },
      { label: "Smart systems", href: "/smart-systems" },
      { label: "Locations", href: "/locations" },
      { label: "Careers", href: "/careers" },
      { label: "FAQs", href: "/faq" },
      { label: "Client support", href: "/client-support" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer
      className="text-white"
      style={{
        // Radial field built from the three logo colours: green (logo mark),
        // indigo (#29166e, logo lettering) and red (#da251d, logo mark).
        // Each hue is darkened only as far as needed for white text to clear
        // 4.5:1 across the whole footer; the pure logo green #5bb531 is kept
        // as the hairline and as the site accent.
        backgroundImage:
          "radial-gradient(135% 145% at 8% 100%, #2f6b1e 0%, #26541c 16%, #1b3a22 30%, #29166e 52%, #1a1140 68%, #8e2018 86%, #da251d 100%)",
        borderTop: "2px solid #5bb531",
      }}
    >
      <div className="container-x py-16">
        <div className="grid-12 gap-y-10">
          <div className="col-span-4 md:col-span-8 lg:col-span-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="Focus Group Limited" className="h-10 w-auto mb-6 opacity-90" />
            <p className="t-body-sm text-white max-w-sm">
              An integrated ICT group with Nigerian roots, bringing specialist
              technology businesses together to solve complex organisational
              problems.
            </p>
            <p className="t-meta text-white/95 mt-6">
              Engineering Africa&rsquo;s digital future.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title} className="col-span-2 md:col-span-4 lg:col-span-3">
              <p className="t-eyebrow text-white/95 mb-4">{col.title}</p>
              <ul className="flex flex-col gap-1 t-body-sm">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className="flex min-h-[40px] items-center text-white/95 hover:text-white hover:underline underline-offset-4 transition-colors"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-6 border-t border-white/25 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <p className="t-meta text-white/95">
            © 2026 Focus Group Limited. RC 1511690.
          </p>
          <p className="t-meta text-white/95">
            ISO 9001:2015 quality management system.
          </p>
        </div>
      </div>
    </footer>
  );
}
