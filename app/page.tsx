
import Chatbot from "@/nithin-portfolio/components/Chatbot";
import Hero from "@/nithin-portfolio/components/Hero";
import Navbar from "@/nithin-portfolio/components/Navbar";
import Skills from "@/nithin-portfolio/components/Skills";
import Summary from "@/nithin-portfolio/components/Summary";
import Experience from "@/nithin-portfolio/components/Experience";
import Achievements from "@/nithin-portfolio/components/Achievements";
import Projects from "@/nithin-portfolio/components/Projects";
import Education from "@/nithin-portfolio/components/Education";
import Approach from "@/nithin-portfolio/components/Approach";
import Contact from "@/nithin-portfolio/components/Contact";

export default function Home() {
  return (
    <main className="bg-[#020617] text-white">
      <Navbar />
      <Hero />
      <Summary/>
      <Skills/>
      <Experience/>
      <Achievements/>
      <Projects/>
      <Education/>
      <Approach/>
      <Contact/>
      {/* <Chatbot /> */}
    </main>
  );
}