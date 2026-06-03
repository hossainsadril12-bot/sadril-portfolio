const projects = [
  {
    title: "SaaS Dashboard Platform",
    categories: ["UI/UX Design", "Dashboard", "SaaS"],
    description:
      "Designed a modern dashboard experience focused on usability, performance, and data visualization.",
    accent: "#7c3aed",
    visual: (
      <svg viewBox="0 0 560 340" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <rect width="560" height="340" fill="#0f0f20" />
        {/* Sidebar */}
        <rect x="0" y="0" width="120" height="340" fill="#13132a" />
        <rect x="20" y="30" width="40" height="8" rx="4" fill="#7c3aed" />
        <rect x="20" y="70" width="80" height="6" rx="3" fill="#ffffff18" />
        <rect x="20" y="88" width="80" height="6" rx="3" fill="#7c3aed40" />
        <rect x="20" y="106" width="80" height="6" rx="3" fill="#ffffff18" />
        <rect x="20" y="124" width="80" height="6" rx="3" fill="#ffffff18" />
        <rect x="20" y="142" width="80" height="6" rx="3" fill="#ffffff18" />
        {/* Stat cards */}
        <rect x="140" y="20" width="120" height="70" rx="10" fill="#1a1a35" />
        <rect x="152" y="32" width="50" height="6" rx="3" fill="#a0a0c060" />
        <rect x="152" y="50" width="70" height="12" rx="3" fill="#7c3aed" />
        <rect x="274" y="20" width="120" height="70" rx="10" fill="#1a1a35" />
        <rect x="286" y="32" width="50" height="6" rx="3" fill="#a0a0c060" />
        <rect x="286" y="50" width="70" height="12" rx="3" fill="#e0304e" />
        <rect x="408" y="20" width="132" height="70" rx="10" fill="#1a1a35" />
        <rect x="420" y="32" width="50" height="6" rx="3" fill="#a0a0c060" />
        <rect x="420" y="50" width="70" height="12" rx="3" fill="#2563eb" />
        {/* Chart area */}
        <rect x="140" y="108" width="260" height="140" rx="10" fill="#1a1a35" />
        <rect x="155" y="122" width="80" height="8" rx="3" fill="#ffffff30" />
        {/* Bar chart bars */}
        <rect x="158" y="200" width="22" height="32" rx="4" fill="#7c3aed60" />
        <rect x="190" y="178" width="22" height="54" rx="4" fill="#7c3aed" />
        <rect x="222" y="190" width="22" height="42" rx="4" fill="#7c3aed60" />
        <rect x="254" y="166" width="22" height="66" rx="4" fill="#7c3aed" />
        <rect x="286" y="185" width="22" height="47" rx="4" fill="#7c3aed60" />
        <rect x="318" y="158" width="22" height="74" rx="4" fill="#7c3aed" />
        <rect x="350" y="174" width="22" height="58" rx="4" fill="#7c3aed60" />
        {/* Right panel */}
        <rect x="414" y="108" width="126" height="140" rx="10" fill="#1a1a35" />
        <rect x="426" y="122" width="60" height="6" rx="3" fill="#ffffff30" />
        <rect x="426" y="142" width="100" height="5" rx="2" fill="#7c3aed40" />
        <rect x="426" y="142" width="64" height="5" rx="2" fill="#7c3aed" />
        <rect x="426" y="160" width="100" height="5" rx="2" fill="#e0304e40" />
        <rect x="426" y="160" width="40" height="5" rx="2" fill="#e0304e" />
        <rect x="426" y="178" width="100" height="5" rx="2" fill="#2563eb40" />
        <rect x="426" y="178" width="80" height="5" rx="2" fill="#2563eb" />
        {/* Bottom table */}
        <rect x="140" y="262" width="400" height="60" rx="10" fill="#1a1a35" />
        <rect x="155" y="275" width="50" height="5" rx="2" fill="#ffffff20" />
        <rect x="250" y="275" width="50" height="5" rx="2" fill="#ffffff20" />
        <rect x="345" y="275" width="50" height="5" rx="2" fill="#ffffff20" />
        <rect x="155" y="294" width="80" height="5" rx="2" fill="#ffffff10" />
        <rect x="250" y="294" width="60" height="5" rx="2" fill="#7c3aed40" />
        <rect x="345" y="294" width="70" height="5" rx="2" fill="#ffffff10" />
      </svg>
    ),
  },
  {
    title: "E-Commerce Experience",
    categories: ["UI/UX Design", "E-Commerce", "Redesign"],
    description:
      "Redesigned the shopping journey to improve product discovery, user engagement, and conversion rates.",
    accent: "#e0304e",
    visual: (
      <svg viewBox="0 0 560 340" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <rect width="560" height="340" fill="#120810" />
        {/* Nav */}
        <rect x="0" y="0" width="560" height="48" fill="#1a0a10" />
        <rect x="30" y="18" width="60" height="12" rx="4" fill="#e0304e" />
        <rect x="200" y="20" width="40" height="8" rx="3" fill="#ffffff20" />
        <rect x="254" y="20" width="40" height="8" rx="3" fill="#ffffff20" />
        <rect x="308" y="20" width="40" height="8" rx="3" fill="#ffffff20" />
        <rect x="490" y="14" width="40" height="20" rx="6" fill="#e0304e" />
        {/* Hero product */}
        <rect x="30" y="68" width="240" height="240" rx="16" fill="#1e0c14" />
        <ellipse cx="150" cy="188" rx="80" ry="80" fill="#e0304e18" />
        <rect x="90" y="128" width="120" height="120" rx="10" fill="#e0304e30" />
        <rect x="105" y="143" width="90" height="90" rx="8" fill="#e0304e50" />
        {/* Product info */}
        <rect x="290" y="68" width="240" height="30" rx="4" fill="none" />
        <rect x="290" y="72" width="160" height="14" rx="4" fill="#ffffff90" />
        <rect x="290" y="98" width="220" height="8" rx="3" fill="#ffffff30" />
        <rect x="290" y="114" width="180" height="8" rx="3" fill="#ffffff30" />
        {/* Stars */}
        {[0,1,2,3,4].map(i => (
          <polygon key={i} points="0,-6 1.8,-2 6,-2 3,1 4,6 0,3 -4,6 -3,1 -6,-2 -1.8,-2"
            transform={`translate(${296+i*16}, 138)`} fill="#e0304e" />
        ))}
        <rect x="290" y="156" width="50" height="8" rx="3" fill="#ffffff20" />
        {/* Price */}
        <rect x="290" y="180" width="90" height="18" rx="4" fill="#e0304e" />
        <rect x="290" y="210" width="140" height="14" rx="6" fill="#1e0c14" stroke="#e0304e" strokeWidth="1.5" />
        {/* Product thumbnails */}
        <rect x="290" y="236" width="52" height="52" rx="8" fill="#1e0c14" stroke="#e0304e" strokeWidth="1.5" />
        <rect x="352" y="236" width="52" height="52" rx="8" fill="#1e0c14" stroke="#ffffff10" strokeWidth="1" />
        <rect x="414" y="236" width="52" height="52" rx="8" fill="#1e0c14" stroke="#ffffff10" strokeWidth="1" />
        <rect x="476" y="236" width="52" height="52" rx="8" fill="#1e0c14" stroke="#ffffff10" strokeWidth="1" />
      </svg>
    ),
  },
  {
    title: "Agency Website",
    categories: ["Web Design", "Branding", "Agency"],
    description:
      "Created a high-converting digital presence that effectively showcases services and attracts potential clients.",
    accent: "#2563eb",
    visual: (
      <svg viewBox="0 0 560 340" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <rect width="560" height="340" fill="#060820" />
        {/* Nav */}
        <rect x="0" y="0" width="560" height="50" fill="#08082a" />
        <circle cx="40" cy="25" r="10" fill="#2563eb" />
        <rect x="200" y="20" width="35" height="10" rx="3" fill="#ffffff20" />
        <rect x="248" y="20" width="35" height="10" rx="3" fill="#ffffff20" />
        <rect x="296" y="20" width="35" height="10" rx="3" fill="#ffffff20" />
        <rect x="484" y="16" width="56" height="18" rx="6" fill="#2563eb" />
        {/* Hero headline */}
        <rect x="30" y="75" width="320" height="28" rx="5" fill="#ffffff" />
        <rect x="30" y="113" width="260" height="20" rx="4" fill="#ffffff80" />
        <rect x="30" y="143" width="200" height="14" rx="3" fill="#ffffff40" />
        {/* CTA buttons */}
        <rect x="30" y="172" width="100" height="32" rx="8" fill="#2563eb" />
        <rect x="142" y="172" width="100" height="32" rx="8" fill="none" stroke="#2563eb" strokeWidth="1.5" />
        {/* Hero visual — floating cards */}
        <rect x="340" y="58" width="190" height="120" rx="14" fill="#0e0e30" stroke="#2563eb30" strokeWidth="1" />
        <rect x="356" y="74" width="80" height="10" rx="3" fill="#2563eb" />
        <rect x="356" y="94" width="120" height="6" rx="2" fill="#ffffff20" />
        <rect x="356" y="108" width="100" height="6" rx="2" fill="#ffffff15" />
        <rect x="356" y="140" width="60" height="20" rx="6" fill="#2563eb40" />
        <rect x="430" y="140" width="60" height="20" rx="6" fill="#2563eb" />
        {/* Stats row */}
        <rect x="30" y="232" width="120" height="72" rx="12" fill="#0e0e30" stroke="#ffffff0a" strokeWidth="1" />
        <rect x="45" y="248" width="40" height="16" rx="3" fill="#2563eb" />
        <rect x="45" y="272" width="70" height="6" rx="2" fill="#ffffff30" />
        <rect x="168" y="232" width="120" height="72" rx="12" fill="#0e0e30" stroke="#ffffff0a" strokeWidth="1" />
        <rect x="183" y="248" width="40" height="16" rx="3" fill="#e0304e" />
        <rect x="183" y="272" width="70" height="6" rx="2" fill="#ffffff30" />
        <rect x="306" y="232" width="120" height="72" rx="12" fill="#0e0e30" stroke="#ffffff0a" strokeWidth="1" />
        <rect x="321" y="248" width="40" height="16" rx="3" fill="#7c3aed" />
        <rect x="321" y="272" width="70" height="6" rx="2" fill="#ffffff30" />
        {/* Decorative circle */}
        <circle cx="480" cy="240" r="60" fill="none" stroke="#2563eb20" strokeWidth="20" />
        <circle cx="480" cy="240" r="40" fill="none" stroke="#2563eb15" strokeWidth="10" />
      </svg>
    ),
  },
  {
    title: "Mobile Finance App",
    categories: ["Mobile Design", "Fintech", "UX Research"],
    description:
      "Designed a user-friendly financial management experience with simplified workflows and clear navigation.",
    accent: "#7c3aed",
    visual: (
      <svg viewBox="0 0 560 340" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <rect width="560" height="340" fill="#0a0618" />
        {/* Phone frame 1 - main */}
        <rect x="170" y="20" width="140" height="300" rx="24" fill="#13102a" stroke="#7c3aed40" strokeWidth="1.5" />
        <rect x="182" y="34" width="116" height="272" rx="16" fill="#0f0d22" />
        {/* Status bar */}
        <rect x="195" y="42" width="40" height="5" rx="2" fill="#ffffff20" />
        <rect x="270" y="42" width="20" height="5" rx="2" fill="#ffffff20" />
        {/* Balance card */}
        <rect x="188" y="56" width="104" height="64" rx="10" fill="#7c3aed" />
        <rect x="198" y="66" width="50" height="5" rx="2" fill="#ffffff60" />
        <rect x="198" y="78" width="70" height="12" rx="3" fill="#ffffff" />
        <rect x="198" y="98" width="40" height="6" rx="2" fill="#ffffff40" />
        {/* Chart */}
        <rect x="188" y="130" width="104" height="56" rx="8" fill="#1a1535" />
        <polyline points="196,174 210,158 224,165 238,148 252,152 266,140 280,144" fill="none" stroke="#7c3aed" strokeWidth="2" />
        <polyline points="196,174 210,158 224,165 238,148 252,152 266,140 280,144 280,186 196,186" fill="#7c3aed20" />
        {/* Transactions */}
        <rect x="188" y="196" width="104" height="18" rx="5" fill="#1a1535" />
        <circle cx="201" cy="205" r="5" fill="#e0304e" />
        <rect x="212" y="201" width="44" height="4" rx="2" fill="#ffffff30" />
        <rect x="262" y="201" width="22" height="4" rx="2" fill="#e0304e60" />
        <rect x="188" y="220" width="104" height="18" rx="5" fill="#1a1535" />
        <circle cx="201" cy="229" r="5" fill="#2563eb" />
        <rect x="212" y="225" width="44" height="4" rx="2" fill="#ffffff30" />
        <rect x="262" y="225" width="22" height="4" rx="2" fill="#2563eb60" />
        <rect x="188" y="244" width="104" height="18" rx="5" fill="#1a1535" />
        <circle cx="201" cy="253" r="5" fill="#7c3aed" />
        <rect x="212" y="249" width="44" height="4" rx="2" fill="#ffffff30" />
        <rect x="262" y="249" width="22" height="4" rx="2" fill="#7c3aed60" />
        {/* Nav bar */}
        <rect x="188" y="278" width="104" height="20" rx="6" fill="#1a1535" />
        {[0,1,2,3].map(i => (
          <circle key={i} cx={205+i*26} cy={288} r="4" fill={i===0 ? "#7c3aed" : "#ffffff20"} />
        ))}

        {/* Phone frame 2 - left, tilted */}
        <rect x="30" y="60" width="110" height="220" rx="18" fill="#13102a" stroke="#7c3aed20" strokeWidth="1"
          transform="rotate(-8 85 170)" />
        <rect x="40" y="72" width="90" height="196" rx="12" fill="#0f0d22"
          transform="rotate(-8 85 170)" />
        <rect x="52" y="90" width="66" height="40" rx="7" fill="#7c3aed80"
          transform="rotate(-8 85 170)" />

        {/* Phone frame 3 - right, tilted */}
        <rect x="420" y="60" width="110" height="220" rx="18" fill="#13102a" stroke="#7c3aed20" strokeWidth="1"
          transform="rotate(8 475 170)" />
        <rect x="430" y="72" width="90" height="196" rx="12" fill="#0f0d22"
          transform="rotate(8 475 170)" />
        <rect x="442" y="90" width="66" height="40" rx="7" fill="#e0304e40"
          transform="rotate(8 475 170)" />
      </svg>
    ),
  },
];

export default function ProjectsSection() {
  return (
    <section id="work" className="bg-[#060610] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Header row — split layout like reference */}
        <div className="fade-up flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7c3aed]" />
              <span className="text-xs text-[#a0a0c0] font-semibold tracking-wide uppercase">Featured Projects</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.05]">
              Explore my portfolio<br className="hidden sm:block" /> to see the magic
            </h2>
          </div>
          <p className="text-[15px] text-[#a0a0c0] max-w-xs leading-relaxed lg:text-right lg:pb-2">
            A collection of projects where design thinking met real-world challenges and delivered results.
          </p>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-white/8 mb-0" />

        {/* Project rows */}
        {projects.map((project, idx) => (
          <div key={project.title}>
            <div className="fade-up flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-16 py-12 lg:py-14 px-0">

              {/* Left: info ~38% */}
              <div className="lg:w-[38%] flex flex-col gap-5 flex-shrink-0">
                {/* Index number */}
                <span className="text-xs font-bold tracking-[0.2em] text-[#a0a0c060] uppercase">
                  {String(idx + 1).padStart(2, "0")}
                </span>

                {/* Title */}
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                  {project.title}
                </h3>

                {/* Category tags — stacked vertically like reference */}
                <div className="flex flex-col gap-1.5">
                  {project.categories.map((cat) => (
                    <span key={cat} className="text-sm text-[#a0a0c0] font-medium">
                      {cat}
                    </span>
                  ))}
                </div>

                {/* Learn more button */}
                <button
                  className="mt-2 w-fit inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 text-sm font-semibold text-white/70 hover:border-white/40 hover:text-white transition-all duration-200"
                >
                  View Project
                  <span className="text-base leading-none" style={{ color: project.accent }}>→</span>
                </button>
              </div>

              {/* Right: visual ~62% */}
              <div className="lg:flex-1 rounded-2xl overflow-hidden" style={{ aspectRatio: "16/9", background: "#0c0c1e" }}>
                {project.visual}
              </div>

            </div>
            {/* Divider between rows */}
            <div className="w-full h-px bg-white/8" />
          </div>
        ))}

      </div>
    </section>
  );
}
