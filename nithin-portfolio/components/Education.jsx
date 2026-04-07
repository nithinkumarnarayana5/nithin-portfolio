"use client";

export default function Education() {
  return (
    <section className="px-20 py-24 bg-[#020617] text-white">

      {/* TITLE */}
      <div className="mb-16">
        <p className="text-blue-400 text-sm border border-blue-500 inline-block px-4 py-1 rounded-full">
          EDUCATION
        </p>

        <h2 className="text-5xl font-bold mt-4">
          Academic Background
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT CARD */}
        <div className="p-6 rounded-2xl bg-[#0a0f1f] border border-blue-900 hover:border-blue-500 transition">

          <div className="border-l-2 border-blue-500 pl-4">

            <h3 className="text-xl font-semibold mb-2">
              KSR College Of Arts and Science
            </h3>

            <p className="text-gray-400">
              Bachelor of Computer Science
            </p>

            <p className="text-gray-500 mt-2">
              CGPA: 8.6 / 10
            </p>

            <p className="text-gray-500 mt-2">
              2020 – 2023 | Tiruchengode, TN
            </p>

          </div>

          {/* COURSEWORK */}
          <div className="mt-6 text-gray-400 text-sm">
            <span className="font-semibold text-white">
              Relevant Coursework:
            </span>{" "}
            Data Structures & Algorithms, Database Management Systems, Operating Systems, Object-Oriented Programming, Web Technologies.
          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div>
         <img
            src="/campus.webp"
            alt="education"
            className="w-[500px] h-[300px] object-fit rounded-xl shadow-lg"
            />
        </div>

      </div>

    </section>
  );
}