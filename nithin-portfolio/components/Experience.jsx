"use client";

export default function Experience() {
  const experiences = [
    {
      title: "Reusable UI Components",
      desc: "Developed reusable UI components and front-end libraries, improving maintainability and development speed.",
    },
    {
      title: "Microservices Development",
      desc: "Contributed to developing and maintaining microservices using Node.js and Express, improving API efficiency and scalability.",
    },
    {
      title: "JWT Authentication & Authorization",
      desc: "Implemented JWT-based authentication and authorization, enhancing application security and user access control.",
    },
    {
      title: "Database Optimization",
      desc: "Optimized MySQL performance using stored procedures, indexes, and full-text search, reducing page load time by 15%.",
    },
    {
      title: "SMS & WhatsApp Notification System",
      desc: "Designed and implemented automated SMS and WhatsApp notification systems using backend APIs, enabling real-time alerts, reminders, and improved client engagement.",
    },
    {
      title: "Real-Time Location Data Streaming",
      desc: "Implemented WebSocket-based real-time data streaming for monitoring performance and operational metrics.",
    },
  ];

  return (
    <section id="experience"  className="px-20 py-24 bg-[#020617] text-white">

      {/* HEADER */}
      <div className="mb-12">
        <h2 className="text-5xl font-bold">
          Veetee Technologies
        </h2>

        <p className="text-gray-400 mt-2">
          Software Engineer | Feb 2024 – Feb 2026 | Chennai, TN
        </p>
      </div>

      {/* CARDS */}
      <div className="grid md:grid-cols-3 gap-8">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="p-6 rounded-2xl bg-[#0a0f1f] border border-blue-900 hover:border-blue-500 hover:shadow-[0_0_25px_rgba(59,130,246,0.2)] transition"
          >
            <div className="border-l-2 border-blue-500 pl-4">
              <h3 className="text-xl font-semibold mb-4">
                {exp.title}
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed">
                {exp.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}