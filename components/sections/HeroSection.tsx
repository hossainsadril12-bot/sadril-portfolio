import Image from "next/image";

// ─── Tool Icon Badges ──────────────────────────────────────────────────────────

function FigmaIcon() {
  return (
    <div className="w-14 h-14 rounded-2xl shadow-xl flex items-center justify-center" style={{ background: "#1e1e1e" }}>
      <svg viewBox="0 0 28 42" width="18" height="27" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Top-left: red */}
        <path d="M0 7a7 7 0 0 1 7-7h7v14H7A7 7 0 0 1 0 7z" fill="#f24e1e"/>
        {/* Top-right: pink */}
        <path d="M14 0h7a7 7 0 0 1 0 14h-7V0z" fill="#ff7262"/>
        {/* Mid-left: purple */}
        <path d="M0 21a7 7 0 0 1 7-7h7v14H7a7 7 0 0 1-7-7z" fill="#a259ff"/>
        {/* Mid-right: blue circle */}
        <circle cx="21" cy="21" r="7" fill="#1abcfe"/>
        {/* Bottom-left: green */}
        <path d="M0 35a7 7 0 0 1 7-7h7v7a7 7 0 0 1-14 0z" fill="#0acf83"/>
      </svg>
    </div>
  );
}

function Html5Icon() {
  return (
    <div className="w-14 h-14 rounded-2xl shadow-xl flex items-center justify-center" style={{ background: "#e34c26" }}>
      <svg viewBox="0 0 32 36" width="22" height="25" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* HTML5 shield outline */}
        <path d="M2 2 L4.5 30 L16 33.5 L27.5 30 L30 2 Z" fill="#ef6028" stroke="white" strokeWidth="1.5"/>
        <path d="M16 30.5 L25.5 27.8 L27.6 5 H16 Z" fill="white" fillOpacity="0.25"/>
        {/* H5 text */}
        <text x="16" y="21" textAnchor="middle" fill="white" fontSize="12" fontWeight="900" fontFamily="Arial, sans-serif">H5</text>
      </svg>
    </div>
  );
}

function Css3Icon() {
  return (
    <div className="w-14 h-14 rounded-2xl shadow-xl flex items-center justify-center" style={{ background: "#264de4" }}>
      <svg viewBox="0 0 32 36" width="22" height="25" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* CSS3 shield outline */}
        <path d="M2 2 L4.5 30 L16 33.5 L27.5 30 L30 2 Z" fill="#3d6be4" stroke="white" strokeWidth="1.5"/>
        <path d="M16 30.5 L25.5 27.8 L27.6 5 H16 Z" fill="white" fillOpacity="0.25"/>
        {/* C3 text */}
        <text x="16" y="21" textAnchor="middle" fill="white" fontSize="12" fontWeight="900" fontFamily="Arial, sans-serif">C3</text>
      </svg>
    </div>
  );
}

function JsIcon() {
  return (
    <div className="w-14 h-14 rounded-2xl shadow-xl flex items-center justify-center" style={{ background: "#f7df1e" }}>
      <svg viewBox="0 0 32 32" width="22" height="22" fill="none" xmlns="http://www.w3.org/2000/svg">
        <text x="4" y="24" fill="#323330" fontSize="18" fontWeight="900" fontFamily="Arial, sans-serif">JS</text>
      </svg>
    </div>
  );
}

const orbitTools = [
  { Icon: FigmaIcon,  delay: "0s"  },
  { Icon: Html5Icon, delay: "-3s" },
  { Icon: Css3Icon,  delay: "-6s" },
  { Icon: JsIcon,    delay: "-9s" },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 min-h-screen items-center">

        {/* ── LEFT: Text Content ── */}
        <div className="flex flex-col gap-7 pt-32 pb-20 lg:py-0 lg:pr-12 z-10">

          {/* Badge */}
          <div className="fade-up inline-flex items-center gap-2 w-fit px-4 py-1.5 rounded-full bg-[#f3eeff] border border-[#e0d4ff]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7c3aed] animate-pulse" />
            <span className="text-xs text-[#7c3aed] font-semibold tracking-wide uppercase">
              Available for Work
            </span>
          </div>

          {/* Heading */}
          <h1 className="fade-up fade-up-delay-1 text-[52px] sm:text-[62px] xl:text-[72px] font-extrabold leading-[1.0] tracking-tight text-[#0f0f1a]">
            Designing<br />
            <span className="text-[#7c3aed]">digital</span><br />
            experiences<br />
            people love
          </h1>

          {/* Description */}
          <p className="fade-up fade-up-delay-2 text-base sm:text-lg text-[#555] leading-relaxed max-w-[420px]">
            I help startups and growing brands transform ideas into intuitive,
            user-centered products that look beautiful and drive real results.
          </p>

          {/* CTA */}
          <div className="fade-up fade-up-delay-3 flex flex-wrap items-center gap-5 pt-1">
            <a
              href="#work"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-base font-bold text-white bg-[#7c3aed] hover:bg-[#6d28d9] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-lg shadow-[#7c3aed]/25"
            >
              View My Work
              <span className="tracking-tighter text-lg">——→</span>
            </a>
            <a
              href="#contact"
              className="text-sm font-semibold text-[#555] hover:text-[#7c3aed] underline underline-offset-4 transition-colors"
            >
              Let&apos;s Talk
            </a>
          </div>

          {/* Social proof */}
          <div className="fade-up fade-up-delay-4 flex items-start gap-4 pt-2 max-w-md">
            <div className="flex-shrink-0 flex -space-x-2 mt-0.5">
              {[
                "from-[#e0304e] to-[#7c3aed]",
                "from-[#7c3aed] to-[#2563eb]",
                "from-[#2563eb] to-[#e0304e]",
              ].map((g, i) => (
                <div
                  key={i}
                  className={`w-8 h-8 rounded-full border-2 border-white bg-gradient-to-br ${g}`}
                />
              ))}
            </div>
            <div>
              <p className="text-sm text-[#333] leading-relaxed italic">
                &ldquo;Sadril has an exceptional ability to transform complex ideas
                into simple and intuitive experiences.&rdquo;
              </p>
              <p className="text-xs text-[#999] mt-1 font-medium">— Happy Client</p>
            </div>
          </div>
        </div>

        {/* ── RIGHT: Circle + Orbit ── */}
        <div className="fade-up fade-up-delay-2 relative hidden lg:block h-screen">

          {/* Background shape 1 — pink top-right corner */}
          <div
            className="absolute top-0 right-[-80px] w-full h-[44%]"
            style={{ background: "#f9c8e0", borderRadius: "0 0 0 60%" }}
          />


          {/* ── Main circle + orbiting icons ── */}
          <div
            className="absolute"
            style={{
              width: "460px",
              height: "460px",
              top: "50%",
              left: "50%",
              transform: "translate(-46%, -50%)",
            }}
          >
            {/* Purple background circle — soft shadow, no hard border */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: "#7c3aed",
                boxShadow: "0 20px 60px rgba(124, 58, 237, 0.30), 0 4px 20px rgba(124, 58, 237, 0.15)",
              }}
            />

            {/* Sadril's photo inside the circle */}
            <div className="absolute inset-0 z-10 rounded-full overflow-hidden">
              <Image
                src="/images/sadril-hero.png"
                alt="Sadril Hossain — UI/UX Designer"
                fill
                className="object-cover object-top scale-110"
                priority
              />
            </div>

            {/* Orbiting tool icons — each arm rotates, icon counter-rotates */}
            {orbitTools.map(({ Icon, delay }, i) => (
              <div
                key={i}
                className="absolute z-20"
                style={{
                  top: "50%",
                  left: "50%",
                  width: 0,
                  height: 0,
                  animation: `orbit-spin 12s linear infinite`,
                  animationDelay: delay,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    top: "-285px",
                    left: "-28px",
                    animation: `orbit-counter 12s linear infinite`,
                    animationDelay: delay,
                  }}
                >
                  <Icon />
                </div>
              </div>
            ))}
          </div>

          {/* Floating stat — Happy Clients */}
          <div className="absolute z-40 top-[22%] left-[0px] px-4 py-3 rounded-2xl bg-white border border-gray-100 shadow-xl">
            <p className="text-[11px] text-[#999] leading-none mb-1">Happy Clients</p>
            <p className="text-xl font-extrabold text-[#7c3aed] leading-none">30+</p>
          </div>

          {/* Floating stat — Projects Done */}
          <div className="absolute z-40 bottom-[28%] left-[0px] px-4 py-3 rounded-2xl bg-white border border-gray-100 shadow-xl">
            <p className="text-[11px] text-[#999] leading-none mb-1">Projects Done</p>
            <p className="text-xl font-extrabold text-[#7c3aed] leading-none">50+</p>
          </div>

        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2">
        <span className="text-[10px] tracking-[0.2em] uppercase text-[#bbb]">Scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-[#7c3aed] to-transparent" />
      </div>
    </section>
  );
}
