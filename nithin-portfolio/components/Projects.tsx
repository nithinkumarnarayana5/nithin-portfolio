"use client";

export default function Projects() {
  const modules = [
    {
      title: "Product Homepage",
      desc: "Developed the unified product homepage showcasing ERP products with subscription plans and onboarding.",
    },
    {
      title: "Sales & POS",
      desc: "Built modules handling sales orders, invoices, returns, billing, and inventory synchronization.",
    },
    {
      title: "Payroll",
      desc: "Implemented attendance-based salary processing, deductions, payslip generation, and compliance workflows.",
    },
    {
      title: "Project Management",
      desc: "Created sprint boards, task tracking, deadlines, comments, and role-based access control.",
    },
    {
      title: "Asset Management",
      desc: "Developed asset tracking with depreciation, maintenance logs, and lifecycle management.",
    },
    {
      title: "Lead Management",
      desc: "Built CRM features including lead assignment, tracking, and follow-ups.",
    },
  ];

  return (
    <section id="projects" className="px-20 py-24 bg-[#020617] text-white">

      {/* HEADER */}
      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">

        {/* LEFT IMAGE */}
        <div>
          <img
            src="/erpimage2.webp"
            alt="ERP"
            className="w-[500px] h-[400px] object-fit rounded-xl shadow-lg"
          />
        </div>

        {/* RIGHT TEXT */}
        <div>
          <h2 className="text-5xl font-bold mb-4">
            Tazk ERP Platform
          </h2>

          <p className="text-gray-400 leading-relaxed">
            Multi-tenant ERP platform with user onboarding (tazk.in), company provisioning,
            and centralized workspace access. Built using React.js, Next.js, Node.js,
            Express.js, MySQL, and Material UI.
          </p>
        </div>

      </div>

      {/* MODULE CARDS */}
      <div className="grid md:grid-cols-2 gap-8">
        {modules.map((item, index) => (
          <div
            key={index}
            className="p-6 rounded-2xl bg-[#0a0f1f] border border-blue-900 hover:border-blue-500 hover:shadow-[0_0_25px_rgba(59,130,246,0.2)] transition"
          >
            <div className="border-l-2 border-blue-500 pl-4">
              <h3 className="text-xl font-semibold mb-3">
                {item.title}
              </h3>

              <p className="text-gray-400 text-sm">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}