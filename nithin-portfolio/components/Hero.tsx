"use client";

import { motion } from "framer-motion";
import { PortfolioData } from "../data/portfolio";


export default function Hero() {
  return (
    <section id="home" className="h-screen bg-[#020617] text-white flex items-center justify-between px-20 relative overflow-hidden">

      {/* LEFT SIDE */}
      <div className="max-w-xl">
        <h1 className="text-6xl font-bold">
          {PortfolioData.name}
        </h1>

        <p className="mt-4 text-gray-400">
          Software Engineer | React.js · Next.js · Node.js · Express.js · MySQL
        </p>

        <div className="mt-6 flex gap-4">
          <button className="px-6 py-3 bg-blue-600 rounded-lg">
            Get in Touch
          </button>

        <a
            href="https://www.linkedin.com/in/nithinkumar-n-193675232/"
            target="_blank"
            rel="noopener noreferrer"
            >
            <button className="px-6 py-3 border border-blue-500 rounded-lg hover:bg-blue-600 transition">
                LinkedIn Profile
            </button>
            </a>
        </div>

        <div className="mt-6 text-sm text-gray-400">
          <p>Phone: +91 8825526747</p>
          <p>Email: nithinkumarnarayana5@gmail.com</p>
        </div>
      </div>

      {/* RIGHT SIDE (CIRCLES) */}
      <div className="relative w-[400px] h-[400px]">

        {[
          { text: "Idea", sub: "Understand", x: 0, y: 0 },
          { text: "Code", sub: "Build", x: 150, y: 100 },
          { text: "System", sub: "Integrate", x: 150, y: 250 },
          { text: "Scale", sub: "Optimize", x: 0, y: 250 },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.3 }}
            className="absolute w-28 h-28 rounded-full bg-blue-900/30 border border-blue-500 flex flex-col items-center justify-center shadow-lg"
            style={{ top: item.y, left: item.x }}
          >
            <p className="font-semibold">{item.text}</p>
            <span className="text-xs text-gray-400">{item.sub}</span>
          </motion.div>
        ))}

      </div>

    </section>
  );
}