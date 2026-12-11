// Eight lines that start tangled and leave evenly spaced: complexity made simple.
const starts = [250, 40, 190, 100, 280, 10, 150, 220];

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-y overflow-hidden bg-ink">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12">
        <div data-reveal="up" className="lg:col-span-6">
          <h2 id="about-title" className="display h-section max-w-[14ch]">
            Technology Should Make Business Simpler.
          </h2>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-fog">
            At REXSIS, we believe technology should solve problems, create opportunities, and make
            businesses more efficient. We combine modern web development with intelligent AI
            solutions to help businesses build a stronger digital presence and prepare for the
            future.
          </p>
        </div>
        <div data-reveal="image" className="lg:col-span-6">
          <svg viewBox="0 -36 600 372" aria-hidden="true" fill="none" className="h-auto w-full">
            {starts.map((y, index) => {
              const end = 45 + index * 30;
              const accent = index === 3;
              return (
                <g key={y} stroke={accent ? "#a3acff" : "#f5f3ed"} strokeOpacity={accent ? 1 : 0.32}>
                  <path
                    d={`M0 ${y + 5}C110 ${y} 90 ${300 - y} 190 ${starts[(index + 3) % 8]}S280 ${end} 400 ${end}H600`}
                    strokeWidth={accent ? 2.5 : 1.25}
                  />
                  <rect x="590" y={end - 4} width="8" height="8" fill={accent ? "#a3acff" : "#f5f3ed"} stroke="none" />
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}
