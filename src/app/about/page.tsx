import { Metadata } from "next";
import { SectionHeading } from "@/components/ui/section-heading";
import { About } from "@/components/sections/About";

export const metadata: Metadata = {
  title: "About",
  description: "Beyond the code — Karthik Nayak's background in AI, software engineering and robotics.",
};

export default function AboutPage() {
  return (
    <div className="min-h-[100svh] flex flex-col px-6 md:px-10 py-20 md:py-28">
      <SectionHeading
        title="About"
        description="Computer Science graduate pursuing an M.E. in Artificial Intelligence and Machine Learning at Manipal Academy of Higher Education."
      />
      <About />
    </div>
  );
}
