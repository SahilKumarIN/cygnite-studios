"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Bot,
  Boxes,
  Globe,
  Layers3,
  Palette,
  Smartphone,
} from "lucide-react";

const services = [
  {
    title: "Web Development",
    description:
      "Modern, scalable and blazing fast web platforms engineered for startups and businesses.",
    icon: Globe,
    className: "md:col-span-4 min-h-[320px]",
  },
  {
    title: "Mobile Applications",
    description:
      "Premium Android & iOS experiences crafted with performance, fluidity and modern design systems.",
    icon: Smartphone,
    className: "md:col-span-2 min-h-[320px]",
  },
  {
    title: "AI Automation",
    description:
      "AI agents, workflow automation and intelligent business systems tailored for growth.",
    icon: Bot,
    className: "md:col-span-2 min-h-[280px]",
  },
  {
    title: "UI/UX Design",
    description:
      "Elegant user interfaces and experiences focused on usability and visual excellence.",
    icon: Palette,
    className: "md:col-span-2 min-h-[280px]",
  },
  {
    title: "Backend Systems",
    description:
      "Robust APIs, databases, cloud-native infrastructure and scalable architectures.",
    icon: Layers3,
    className: "md:col-span-2 min-h-[280px]",
  },
  {
    title: "3D Visualization",
    description:
      "Immersive 3D renders, interactive visuals and modern digital storytelling experiences.",
    icon: Boxes,
    className: "md:col-span-6 min-h-[260px]",
  },
];

function ServicesSection() {
  return (
    <section className="relative overflow-hidden bg-white py-28">
      {/* GRID BACKGROUND */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f5f5f5_1px,transparent_1px),linear-gradient(to_bottom,#f5f5f5_1px,transparent_1px)] bg-[size:70px_70px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* HEADER */}
        <div className="mb-20 text-center">
          <span className="mb-5 inline-flex rounded-full border border-gray-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-gray-500 shadow-sm">
            Services
          </span>

          <h2 className="mx-auto max-w-5xl text-5xl font-black leading-tight tracking-tight text-gray-900 md:text-7xl">
            Premium Digital
            <span className="block text-gray-300">
              Experiences & Engineering
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-gray-600">
            We blend creativity, strategy and advanced engineering to craft
            digital products that feel elegant, scalable and future-ready.
          </p>
        </div>

        {/* IMPROVED BENTO GRID */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-6">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-[2rem] border border-gray-200 bg-gradient-to-b from-white to-gray-50 p-8 transition-all duration-500 hover:-translate-y-2 hover:border-gray-300 hover:shadow-[0_25px_80px_rgba(0,0,0,0.08)] ${service.className}`}
              >
                {/* GLOW EFFECT */}
                <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-gray-100 blur-3xl transition-all duration-700 group-hover:scale-150" />

                {/* TOP */}
                <div className="relative flex items-start justify-between">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-black text-white shadow-lg">
                    <Icon size={30} />
                  </div>

                  <Link
                    href="/services"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 transition-all duration-300 hover:bg-black hover:text-white"
                  >
                    <ArrowUpRight size={18} />
                  </Link>
                </div>

                {/* CONTENT */}
                <div className="relative mt-10">
                  <h3 className="text-3xl font-bold tracking-tight text-gray-900">
                    {service.title}
                  </h3>

                  <p className="mt-5 max-w-xl text-base leading-8 text-gray-600">
                    {service.description}
                  </p>
                </div>

                {/* NUMBER */}
                <div className="absolute bottom-5 right-7 select-none text-8xl font-black tracking-tighter text-gray-100 transition-all duration-500 group-hover:text-gray-200">
                  0{index + 1}
                </div>

                {/* HOVER LINE */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-black transition-all duration-500 group-hover:w-full" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
