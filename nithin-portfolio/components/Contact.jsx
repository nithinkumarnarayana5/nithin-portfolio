"use client";

import { Mail, Phone } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="px-20 py-24 bg-[#020617] text-white text-center">

      {/* TITLE */}
      <h2 className="text-5xl font-bold mb-4">
        Let’s Connect
      </h2>

      <p className="text-gray-400 max-w-2xl mx-auto mb-16">
        Interested in collaborating or learning more about my work? I’m always open to discussing
        new opportunities and innovative projects in full stack development.
      </p>

      {/* CARDS */}
      <div className="grid md:grid-cols-3 gap-8 mb-12">

        {/* EMAIL */}
        <div className="p-6 rounded-2xl bg-[#0a0f1f] border border-blue-900 hover:border-blue-500 hover:shadow-[0_0_25px_rgba(59,130,246,0.2)] transition text-left">
          <Mail className="mb-4 text-blue-400" />
          <h3 className="text-lg font-semibold mb-2">Email</h3>
          <p className="text-blue-400">nithinkumarnarayana0@gmail.com</p>
        </div>

        {/* LINKEDIN */}
        <div className="p-6 rounded-2xl bg-[#0a0f1f] border border-blue-900 hover:border-blue-500 hover:shadow-[0_0_25px_rgba(59,130,246,0.2)] transition text-left">
          {/* <Linkedin className="mb-4 text-blue-400" /> */}
          <Mail className="mb-4 text-blue-400" />
          <h3 className="text-lg font-semibold mb-2">LinkedIn</h3>
          <p className="text-blue-400">
            linkedin.com/in/nithinkumar-n-193675232
          </p>
        </div>

        {/* PHONE */}
        <div className="p-6 rounded-2xl bg-[#0a0f1f] border border-blue-900 hover:border-blue-500 hover:shadow-[0_0_25px_rgba(59,130,246,0.2)] transition text-left">
          <Phone className="mb-4 text-blue-400" />
          <h3 className="text-lg font-semibold mb-2">Phone</h3>
          <p className="text-gray-300">(+91) 8825526747</p>
        </div>

      </div>

      {/* BUTTONS */}
      <div className="flex justify-center gap-4">

        <button className="px-6 py-3 bg-blue-600 rounded-lg hover:bg-blue-700 transition">
          Send Message
        </button>

        <a
          href="https://www.linkedin.com/in/nithinkumar-n-193675232/"
          target="_blank"
          className="px-6 py-3 border border-blue-500 rounded-lg hover:bg-blue-600 transition"
        >
          View LinkedIn
        </a>

      </div>

    </section>
  );
}