"use client";

import Link from "next/link";
import React from "react";
import { ArrowRight, Sparkles, Globe, Smartphone, Bot } from "lucide-react";

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-gray-50 to-white">
      {/* BACKGROUND BLUR EFFECTS */}
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-gray-200/40 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-gray-100 blur-3xl" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-6 py-24 text-center lg:py-32">
        {/* BADGE */}
        <div className="mb-6 flex items-center space-x-2 rounded-full border border-gray-200 bg-white/80 px-4 py-2 shadow-sm backdrop-blur-xl">
          <Sparkles size={16} className="text-gray-700" />

          <p className="text-sm font-medium text-gray-700">
            Building Premium Digital Experiences
          </p>
        </div>

        {/* HEADING */}
        <h1 className="max-w-5xl text-5xl font-black leading-tight tracking-tight text-gray-900 md:text-7xl">
          We Build
          <span className="mx-3 bg-gradient-to-r from-black to-gray-500 bg-clip-text text-transparent">
            Modern
          </span>
          Digital Products
        </h1>

        {/* SUBTEXT */}
        <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-600 md:text-xl">
          Cygnite Studios helps brands and startups launch scalable websites,
          mobile apps, AI solutions, and immersive digital experiences with
          elegant design and powerful engineering.
        </p>

        {/* CTA BUTTONS */}
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href="/contact"
            className="group flex items-center space-x-2 rounded-2xl bg-black px-7 py-4 text-sm font-semibold text-white shadow-lg transition hover:scale-105"
          >
            <span>Start a Project</span>

            <ArrowRight
              size={18}
              className="transition group-hover:translate-x-1"
            />
          </Link>

          <Link
            href="/works"
            className="rounded-2xl border border-gray-200 bg-white px-7 py-4 text-sm font-semibold text-gray-800 shadow-sm transition hover:bg-gray-100"
          >
            View Our Work
          </Link>
        </div>

        {/* STATS */}
        <div className="mt-16 grid w-full max-w-4xl grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-gray-200 bg-white/70 p-6 shadow-sm backdrop-blur-xl">
            <div className="mb-4 flex justify-center">
              <Globe size={28} className="text-gray-700" />
            </div>

            <h3 className="text-3xl font-bold text-gray-900">50+</h3>

            <p className="mt-2 text-sm text-gray-600">
              Websites & Platforms Delivered
            </p>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-white/70 p-6 shadow-sm backdrop-blur-xl">
            <div className="mb-4 flex justify-center">
              <Smartphone size={28} className="text-gray-700" />
            </div>

            <h3 className="text-3xl font-bold text-gray-900">25+</h3>

            <p className="mt-2 text-sm text-gray-600">Mobile Apps Developed</p>
          </div>

          <div className="rounded-3xl border border-gray-200 bg-white/70 p-6 shadow-sm backdrop-blur-xl">
            <div className="mb-4 flex justify-center">
              <Bot size={28} className="text-gray-700" />
            </div>

            <h3 className="text-3xl font-bold text-gray-900">AI Powered</h3>

            <p className="mt-2 text-sm text-gray-600">
              Automation & Smart Solutions
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
