"use client";

import React from "react";

import {
  SiDocker,
  SiFirebase,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const techStack = [
  {
    name: "React",
    icon: SiReact,
    angle: 0,
  },
  {
    name: "Next.js",
    icon: SiNextdotjs,
    angle: 36,
  },
  {
    name: "Tailwind",
    icon: SiTailwindcss,
    angle: 72,
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
    angle: 108,
  },
  {
    name: "Firebase",
    icon: SiFirebase,
    angle: 144,
  },
  {
    name: "Supabase",
    icon: SiSupabase,
    angle: 180,
  },
  {
    name: "Docker",
    icon: SiDocker,
    angle: 216,
  },
  {
    name: "OpenAI",
    icon: SiOpenai,
    angle: 252,
  },
  {
    name: "Node.js",
    icon: SiNodedotjs,
    angle: 288,
  },
  {
    name: "MongoDB",
    icon: SiMongodb,
    angle: 324,
  },
];

function TechStackSection() {
  return (
    <section className="relative overflow-hidden bg-[#fafafa] py-32">
      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#e5e7eb_0%,transparent_70%)] opacity-60" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* HEADER */}
        <div className="mb-24 text-center">
          <span className="mb-5 inline-flex rounded-full border border-gray-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-gray-500 shadow-sm">
            Technology Stack
          </span>

          <h2 className="mx-auto max-w-5xl text-5xl font-black leading-tight tracking-tight text-gray-900 md:text-7xl">
            Powered By
            <span className="block text-gray-300">Modern Technologies</span>
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-gray-600">
            We leverage cutting-edge technologies and scalable systems to craft
            premium digital experiences.
          </p>
        </div>

        {/* ORBIT SECTION */}
        <div className="relative mx-auto flex h-[750px] w-full max-w-[750px] items-center justify-center">
          {/* OUTER RINGS */}
          <div className="absolute h-[620px] w-[620px] rounded-full border border-gray-200" />

          <div className="absolute h-[460px] w-[460px] rounded-full border border-dashed border-gray-200" />

          <div className="absolute h-[300px] w-[300px] rounded-full border border-gray-100" />

          {/* CENTER GLOW */}
          <div className="absolute h-[350px] w-[350px] rounded-full bg-gray-200/40 blur-3xl" />

          {/* CENTER CORE */}
          <div className="relative z-20 flex h-56 w-56 flex-col items-center justify-center rounded-full border border-gray-200 bg-white shadow-[0_25px_80px_rgba(0,0,0,0.08)]">
            <div className="text-center">
              <h3 className="text-5xl font-black text-gray-900">Tech</h3>

              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.35em] text-gray-500">
                Stack
              </p>
            </div>
          </div>

          {/* TECH ICONS */}
          {techStack.map((tech, index) => {
            const Icon = tech.icon;

            return (
              <React.Fragment key={index}>
                {/* CONNECTING GLOW LINE */}
                <div
                  className="absolute left-1/2 top-1/2 h-[310px] w-[1px]"
                  style={{
                    transform: `rotate(${tech.angle}deg)`,
                    transformOrigin: "top center",
                  }}
                >
                  <div className="h-full w-full bg-gradient-to-b from-transparent via-gray-300 to-transparent blur-[1px]" />
                </div>

                {/* ICON POSITION */}
                <div
                  className="absolute  "
                  style={{
                    transform: `
                      rotate(${tech.angle}deg)
                      translateY(-280px)
                    `,
                  }}
                >
                  {/* ICON CARD */}
                  <div
                    className="group flex h-24 w-24
                    -translate-x-1/2 -translate-y-1/2
                    flex-col items-center justify-center
                    rounded-3xl border border-gray-200
                    bg-white/90
                    shadow-[0_10px_40px_rgba(0,0,0,0.08)]
                    backdrop-blur-xl
                    transition-all duration-300
                    hover:-translate-y-[55%]
                    hover:scale-110
                    hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)]"
                  >
                    {/* HOVER GLOW */}
                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white to-gray-100 opacity-0 transition duration-500 group-hover:opacity-100" />

                    <Icon size={30} className="relative z-10 text-gray-800" />

                    <p className="relative z-10 mt-2 text-[11px] font-semibold text-gray-600">
                      {tech.name}
                    </p>
                  </div>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default TechStackSection;
