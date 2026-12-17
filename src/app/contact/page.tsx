import { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Karthik Nayak — AI/ML Engineer & Robotics Innovator.",
};

export default function ContactPage() {
  return (
    <div className="min-h-[100svh] flex flex-col px-6 md:px-10 py-20 md:py-28">
      <SectionHeading
        title="Contact"
        description="I'm interested in engineering challenges, AI/ML projects, software development and collaborations that create real-world impact."
      />
      <Contact />
    </div>
  );
}
