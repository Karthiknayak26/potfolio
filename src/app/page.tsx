import { Metadata } from "next";
import ClientHome from "./client-home";

export const metadata: Metadata = {
  title: "Karthik Nayak — AI/ML Engineer & Robotics Innovator",
  description:
    "KARTHIKVERSE — Engineering Intelligence. Building What's Next. AI/ML Engineer, Full-Stack Developer and Robotics Innovator building intelligent systems and practical software.",
};

export default function Home() {
  return <ClientHome />;
}
