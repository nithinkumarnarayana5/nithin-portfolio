"use client";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-[#020617] text-white px-10 py-4 flex justify-end gap-8 z-50">

      <a href="#home" className="hover:text-blue-400">Home</a>
      <a href="#skills" className="hover:text-blue-400">Skills</a>
      <a href="#experience" className="hover:text-blue-400">Experience</a>
      <a href="#projects" className="hover:text-blue-400">Projects</a>
      <a href="#contact" className="hover:text-blue-400">Contact</a>

    </nav>
  );
}