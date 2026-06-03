const testimonials = [
  {
    quote:
      "Sadril has an exceptional ability to transform complex ideas into simple and intuitive experiences.",
    author: "Happy Client",
    role: "Product Manager",
    accent: "#7c3aed",
  },
  {
    quote:
      "Professional, creative, and highly focused on user needs. The final design exceeded our expectations.",
    author: "Happy Client",
    role: "Startup Founder",
    accent: "#e0304e",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-white py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* Header */}
        <div className="fade-up text-center mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f3eeff] border border-[#e0d4ff] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7c3aed]" />
            <span className="text-xs text-[#7c3aed] font-semibold tracking-wide uppercase">Testimonials</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0f0f1a] leading-[1.1]">
            What Clients Say
          </h2>
        </div>

        {/* Quote Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={`fade-up${i === 1 ? " fade-up-delay-2" : ""} relative p-10 rounded-3xl border border-gray-100 bg-white shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300`}
            >
              {/* Quote mark */}
              <div
                className="text-7xl font-extrabold leading-none mb-6 select-none"
                style={{ color: t.accent, opacity: 0.15 }}
              >
                &ldquo;
              </div>

              {/* Quote text */}
              <p className="text-xl sm:text-2xl font-semibold text-[#0f0f1a] leading-relaxed mb-8">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Divider */}
              <div
                className="w-10 h-1 rounded-full mb-6"
                style={{ background: t.accent }}
              />

              {/* Author */}
              <div className="flex items-center gap-4">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-sm"
                  style={{ background: t.accent }}
                >
                  {t.author.charAt(0)}
                </div>
                <div>
                  <p className="font-bold text-[#0f0f1a] text-sm">{t.author}</p>
                  <p className="text-[#999] text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
