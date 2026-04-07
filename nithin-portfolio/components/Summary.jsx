"use client";

export default function Summary() {
  return (
    <section className="px-20 py-24 bg-[#020617] text-white">
      
      <div className="grid md:grid-cols-2 gap-12 items-center">
        
        {/* LEFT IMAGE */}
        <div>
          <img
            src="/summary1.webp"
            alt="developer"
            className="rounded-2xl w-full h-auto shadow-lg"
          />
        </div>

        {/* RIGHT CONTENT */}
        <div>
          <p className="text-blue-400 text-sm mb-4 border border-blue-500 inline-block px-4 py-1 rounded-full">
            PROFESSIONAL SUMMARY
          </p>

          <h2 className="text-4xl font-bold mb-6">
            Delivering Production-Grade Solutions
          </h2>

          <div className="border border-blue-900 rounded-xl p-6 bg-[#0a0f1f]">
            <p className="text-gray-300 leading-relaxed">
              Full Stack Developer with 2+ years of experience specializing in 
              React.js, Next.js, Node.js, and MySQL. Experienced in building ERP systems, 
              payroll modules, and backend automation workflows. Skilled in REST APIs, 
              microservices architecture, and performance optimization. Proven ability 
              to deliver scalable and production-grade applications using Agile methodologies.
            </p>
          </div>
        </div>

      </div>

    </section>
  );
}