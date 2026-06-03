import Image from "next/image";

const skills = [
  "User Experience Design",
  "User Interface Design",
  "Wireframing & Prototyping",
  "Design Systems",
  "User Research",
  "Website & Mobile App Design",
  "Responsive Design",
  "Product Strategy",
];

export default function AboutSection() {
  return (
    <section id="about" className="bg-white py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          {/* ── LEFT: Photo ── */}
          <div className="fade-up relative flex justify-center lg:justify-start">
            <div className="absolute left-4 top-4 w-full max-w-[420px] h-full rounded-3xl bg-[#7c3aed]" />
            <div className="absolute -top-5 right-6 lg:right-0 w-16 h-16 rounded-2xl bg-[#e0304e]" />
            <div className="absolute -bottom-4 left-0 w-10 h-10 rounded-full bg-[#2563eb]" />
            <div className="relative z-10 w-full max-w-[420px] rounded-3xl overflow-hidden bg-[#f3eeff] aspect-[4/5]">
              <Image
                src="/images/sadril-hero.png"
                alt="Sadril Hossain"
                fill
                className="object-cover object-top"
              />
            </div>
            <div className="absolute z-20 -bottom-6 left-8 px-5 py-4 rounded-2xl bg-white border border-gray-100 shadow-xl">
              <p className="text-[11px] text-[#999] leading-none mb-1 font-medium">Years of Experience</p>
              <p className="text-2xl font-extrabold text-[#7c3aed] leading-none">3+</p>
            </div>
          </div>

          {/* ── RIGHT: Content ── */}
          <div className="fade-up fade-up-delay-2 flex flex-col gap-7">

            <div className="inline-flex items-center gap-2 w-fit px-4 py-1.5 rounded-full bg-[#f3eeff] border border-[#e0d4ff]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7c3aed]" />
              <span className="text-xs text-[#7c3aed] font-semibold tracking-wide uppercase">About Me</span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-extrabold leading-[1.1] tracking-tight text-[#0f0f1a]">
              Hello, I&apos;m{" "}
              <span className="text-[#7c3aed]">Sadril Hossain.</span>
            </h2>

            <div className="flex flex-col gap-4">
              <p className="text-base sm:text-lg text-[#555] leading-relaxed">
                I&apos;m a UI/UX Designer passionate about creating meaningful digital
                experiences through strategic design thinking and user-centered
                solutions. I combine research, creativity, and problem-solving to
                build products that are simple, engaging, and effective.
              </p>
              <p className="text-base sm:text-lg text-[#555] leading-relaxed">
                My goal is to bridge the gap between business objectives and user
                needs by crafting experiences that deliver value for both.
              </p>
            </div>

            <div className="w-12 h-1 rounded-full bg-[#7c3aed]" />

            <div>
              <h3 className="text-sm font-bold text-[#0f0f1a] uppercase tracking-widest mb-4">
                What I Bring
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-full text-sm font-medium text-[#7c3aed] bg-[#f3eeff] border border-[#e0d4ff] hover:bg-[#7c3aed] hover:text-white hover:border-[#7c3aed] transition-colors duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-3 px-7 py-3.5 rounded-full text-sm font-bold text-white bg-[#7c3aed] hover:bg-[#6d28d9] transition-colors duration-200 shadow-md shadow-[#7c3aed]/20"
              >
                Let&apos;s Work Together <span>→</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
