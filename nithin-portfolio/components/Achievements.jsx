"use client";

export default function Achievements() {
  const data = [
    {
      title: "20% API Performance Improvement",
      desc: "Achieved through implementing caching strategies and connection pooling in microservices architecture.",
    },
    {
      title: "15% Load Time Reduction",
      desc: "Optimized MySQL performance by implementing stored procedures, indexes, and full-text search.",
    },
    {
      title: "Reusable Components",
      desc: "Built reusable UI components and libraries, reducing development time and improving maintainability.",
    },
    {
      title: "Full-Text Search Indexing",
      desc: "Implemented MySQL full-text indexing to improve search performance and reduce query response time.",
    },
    {
      title: "Lazy Loading & Optimization",
      desc: "Implemented lazy loading and optimized rendering to minimize unnecessary re-renders.",
    },
  ];

  return (
    <section className="px-20 py-24 bg-[#020617] text-white">

      {/* TITLE */}
      <h2 className="text-5xl font-bold mb-16">
        Performance Optimizations & Technical Achievements
      </h2>

      {/* GRID */}
      <div className="grid md:grid-cols-3 gap-8">
        {data.map((item, index) => (
          <div
            key={index}
            className="p-6 rounded-2xl bg-[#0a0f1f] border border-blue-900 hover:border-blue-500 hover:shadow-[0_0_25px_rgba(59,130,246,0.2)] transition"
          >
            <div className="border-l-2 border-blue-500 pl-4">

              <h3 className="text-xl font-semibold mb-4">
                {item.title}
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed">
                {item.desc}
              </p>

            </div>
          </div>
        ))}
      </div>

    </section>
  );
}