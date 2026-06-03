const steps = [
  {
    number: "01",
    title: "Discover",
    description: "Understanding business goals, users, and project requirements.",
    color: "#7c3aed",
  },
  {
    number: "02",
    title: "Research",
    description: "Analyzing competitors, user behaviors, and market opportunities.",
    color: "#e0304e",
  },
  {
    number: "03",
    title: "Define",
    description: "Identifying problems and creating a strategic design direction.",
    color: "#2563eb",
  },
  {
    number: "04",
    title: "Design",
    description: "Building wireframes, user flows, and high-fidelity interfaces.",
    color: "#7c3aed",
  },
  {
    number: "05",
    title: "Test",
    description: "Validating ideas through feedback and usability testing.",
    color: "#e0304e",
  },
  {
    number: "06",
    title: "Deliver",
    description: "Providing development-ready assets and supporting implementation.",
    color: "#2563eb",
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="bg-[#0c0c1e] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <div className="fade-up text-center mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#e0304e]" />
            <span className="text-xs text-[#a0a0c0] font-semibold tracking-wide uppercase">How I Work</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
            My Design Process
          </h2>
          <p className="text-lg text-[#a0a0c0] max-w-xl mx-auto mt-5 leading-relaxed">
            A clear, repeatable process that turns ambiguity into polished, user-centered digital products.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className={`fade-up${i === 1 ? " fade-up-delay-1" : i === 2 ? " fade-up-delay-2" : i === 4 ? " fade-up-delay-1" : i === 5 ? " fade-up-delay-2" : ""} group relative p-8 rounded-3xl bg-[#0f0f20] border border-white/8 hover:border-white/15 hover:-translate-y-1 transition-all duration-300`}
            >
              {/* Step number */}
              <div
                className="text-6xl font-extrabold leading-none mb-6 opacity-90"
                style={{ color: step.color }}
              >
                {step.number}
              </div>

              {/* Divider */}
              <div
                className="w-10 h-1 rounded-full mb-5"
                style={{ background: step.color }}
              />

              {/* Title */}
              <h3 className="text-xl font-bold text-white mb-3">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-[#a0a0c0] text-[15px] leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
