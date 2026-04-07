"use client";

import { Lightbulb, Layers, TrendingUp, Rocket } from "lucide-react";

export default function Approach() {
  const steps = [
    {
      title: "Plan",
      desc: "Analyze requirements and design scalable solutions using Agile methodologies",
      icon: <Lightbulb size={20} />,
    },
    {
      title: "Build",
      desc: "Develop robust features with clean code and reusable components",
      icon: <Layers size={20} />,
    },
    {
      title: "Optimize",
      desc: "Enhance performance through caching, indexing, and best practices",
      icon: <TrendingUp size={20} />,
    },
    {
      title: "Deploy",
      desc: "Deliver production-grade solutions with CI/CD pipelines",
      icon: <Rocket size={20} />,
    },
  ];

  return (
    <section className="px-20 py-24 bg-[#020617] text-white text-center">

      {/* TITLE */}
      <h2 className="text-5xl font-bold mb-16">
        Development Approach
      </h2>

      {/* STEPS */}
      <div className="grid md:grid-cols-4 gap-8 relative">
        {steps.map((step, index) => (
          <div
            key={index}
            className="relative p-6 rounded-2xl bg-[#0a0f1f] border border-blue-900 hover:border-blue-500 hover:shadow-[0_0_25px_rgba(59,130,246,0.2)] transition"
          >
            {/* ICON */}
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-[#020617] border border-blue-500 w-10 h-10 flex items-center justify-center rounded-full">
              {step.icon}
            </div>

            <h3 className="text-xl font-semibold mt-6 mb-3">
              {step.title}
            </h3>

            <p className="text-gray-400 text-sm">
              {step.desc}
            </p>
          </div>
        ))}
      </div>

    </section>
  );
}