import { Metadata } from "next";
import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";

export const metadata: Metadata = {
  title: "About",
  description: "Beyond the code — Karthik Nayak's background in AI, software engineering and robotics.",
};

export default function AboutPage() {
  return (
    <>
      <About />
      <Education />
    </>
  );
}
