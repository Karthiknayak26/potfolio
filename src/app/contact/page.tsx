import { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Karthik Nayak — AI/ML Engineer & Robotics Innovator.",
};

export default function ContactPage() {
  return <Contact />;
}
