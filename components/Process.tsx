"use client";

import React from "react";
import { ArrowRight, Brush, Code2, Rocket, SearchCheck } from "lucide-react";

const processSteps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We understand your vision, goals, audience, and product requirements to create a strong foundation.",
    icon: SearchCheck,
  },
  {
    number: "02",
    title: "Design",
    description:
      "Crafting elegant user experiences and visually stunning interfaces aligned with your brand identity.",
    icon: Brush,
  },
  {
    number: "03",
    title: "Development",
    description:
      "Building scalable, high-performance applications using modern technologies and clean architecture.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Launch",
    description:
      "Deployment, optimization, testing and continuous support to ensure a flawless product experience.",
    icon: Rocket,
  },
];

function ProcessSection() {
  return (
    <section className="relative overflow-hidden bg-white py-32">
      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f5f5f5_1px,transparent_1px),linear-gradient(to_bottom,#f5f5f5_1px,transparent_1px)] bg-[size:80px_80px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* HEADER */}
        <div className="mb-24 text-center">
          <span className="mb-5 inline-flex rounded-full border border-gray-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-gray-500 shadow-sm">
            Our Process
          </span>

          <h2 className="mx-auto max-w-5xl text-5xl font-black leading-tight tracking-tight text-gray-900 md:text-7xl">
            From Vision To
            <span className="block text-gray-300">Digital Reality</span>
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-gray-600">
            Our streamlined workflow ensures every project is crafted with
            precision, scalability, and exceptional attention to detail.
          </p>
        </div>

        {/* PROCESS TIMELINE */}
        <div className="relative">
          {/* CENTER LINE */}
          <div className="absolute left-1/2 top-0 hidden h-full w-[1px] -translate-x-1/2 bg-gradient-to-b from-transparent via-gray-300 to-transparent lg:block" />

          <div className="space-y-12">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`relative flex flex-col items-center gap-10 lg:flex-row ${
                    isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
                >
                  {/* CARD */}
                  <div className="w-full lg:w-1/2">
                    <div className="group relative overflow-hidden rounded-[2rem] border border-gray-200 bg-gradient-to-b from-white to-gray-50 p-10 shadow-[0_10px_50px_rgba(0,0,0,0.04)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_80px_rgba(0,0,0,0.08)]">
                      {/* GLOW */}
                      <div className="absolute right-0 top-0 h-52 w-52 rounded-full bg-gray-100 blur-3xl transition-all duration-500 group-hover:scale-150" />

                      {/* CONTENT */}
                      <div className="relative">
                        {/* TOP */}
                        <div className="flex items-center justify-between">
                          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-black text-white shadow-lg">
                            <Icon size={30} />
                          </div>

                          <span className="text-6xl font-black tracking-tighter text-gray-100">
                            {step.number}
                          </span>
                        </div>

                        {/* TEXT */}
                        <div className="mt-10">
                          <h3 className="text-3xl font-bold tracking-tight text-gray-900">
                            {step.title}
                          </h3>

                          <p className="mt-5 max-w-lg text-base leading-8 text-gray-600">
                            {step.description}
                          </p>
                        </div>

                        {/* ARROW */}
                        <div className="mt-8 flex items-center text-sm font-semibold text-gray-500">
                          <span>Learn More</span>

                          <ArrowRight
                            size={16}
                            className="ml-2 transition-transform duration-300 group-hover:translate-x-2"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* TIMELINE DOT */}
                  <div className="relative z-20 hidden lg:flex">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full border border-gray-200 bg-white shadow-xl">
                      <div className="h-4 w-4 rounded-full bg-black" />
                    </div>
                  </div>

                  {/* EMPTY SPACE */}
                  <div className="hidden lg:block lg:w-1/2" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProcessSection;
