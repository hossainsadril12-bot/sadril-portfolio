const contactLinks = [
  {
    label: "Email",
    value: "hello@sadrilhossain.com",
    href: "mailto:hello@sadrilhossain.com",
    color: "#7c3aed",
    bg: "#f3eeff",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/sadrilhossain",
    href: "https://linkedin.com/in/sadrilhossain",
    color: "#2563eb",
    bg: "#eff6ff",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: "Behance",
    value: "behance.net/sadrilhossain",
    href: "https://behance.net/sadrilhossain",
    color: "#e0304e",
    bg: "#fff1f3",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 12h6a4 4 0 0 0 0-8H2v16h7a4 4 0 0 0 0-8H2" />
        <path d="M15 6h7M15 12h7M15 18h4" />
      </svg>
    ),
  },
];

export default function ContactSection() {
  return (
    <>
      {/* ── Contact CTA ── */}
      <section id="contact" className="bg-[#060610] py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="fade-up max-w-3xl mx-auto text-center">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#e0304e]" />
              <span className="text-xs text-[#a0a0c0] font-semibold tracking-wide uppercase">Get In Touch</span>
            </div>

            {/* Heading */}
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.05] mb-6">
              Let&apos;s Build Something{" "}
              <span className="text-[#7c3aed]">Great</span>{" "}
              Together
            </h2>

            {/* Description */}
            <p className="text-lg text-[#a0a0c0] leading-relaxed mb-12 max-w-2xl mx-auto">
              Looking for a designer who can create experiences users love and
              businesses benefit from? Let&apos;s discuss your next project and turn
              your vision into a meaningful digital product.
            </p>

            {/* CTA Button */}
            <a
              href="mailto:hello@sadrilhossain.com"
              className="inline-flex items-center gap-3 px-10 py-5 rounded-full text-base font-bold text-white bg-[#7c3aed] hover:bg-[#6d28d9] transition-colors duration-200 shadow-xl shadow-[#7c3aed]/25 mb-16"
            >
              Contact Me <span className="text-lg">→</span>
            </a>

            {/* Contact Links */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {contactLinks.map((link, i) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className={`fade-up${i === 1 ? " fade-up-delay-1" : i === 2 ? " fade-up-delay-2" : ""} group flex items-center gap-4 p-5 rounded-2xl bg-[#0f0f20] border border-white/8 hover:border-white/20 hover:-translate-y-0.5 transition-all duration-200 text-left`}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: link.bg, color: link.color }}
                  >
                    {link.icon}
                  </div>
                  <div>
                    <p className="text-xs text-[#6060a0] font-medium mb-0.5">{link.label}</p>
                    <p className="text-sm text-white font-semibold truncate">{link.value}</p>
                  </div>
                </a>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-[#060610] border-t border-white/5 py-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#6060a0]">
            © 2025 <span className="text-white font-semibold">Sadril Hossain</span>. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["About", "Services", "Work", "Process"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm text-[#6060a0] hover:text-white transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
