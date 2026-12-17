"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, GitBranch, Link, Send, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const schema = z.object({
  name: z.string().min(2, "Please enter your name").trim(),
  email: z.string().email("Please enter a valid email").trim(),
  subject: z.string().min(3, "Subject is too short").trim(),
  message: z.string().min(10, "Message is too short").trim(),
});

type ContactFormValues = z.infer<typeof schema>;

// Configurable: set to true to display a phone number.
const SHOW_PHONE = false;
const PHONE_NUMBER = "+91 XXXXX XXXXX";

const links = [
  { label: "Email", url: "mailto:karthiknayak26@gmail.com", icon: Mail },
  { label: "GitHub", url: "https://github.com/Karthiknayak26", icon: GitBranch },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/karthik-nayak-b90105306/", icon: Link },
];

export function Contact() {
  const [status, setStatus] = useState<{ type: "idle" | "success" | "error"; message: string }>({
    type: "idle",
    message: "",
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: ContactFormValues) => {
    // No backend is configured, so we honestly fall back to mailto with the
    // message pre-filled rather than pretending it was sent.
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\nSubject: ${data.subject}\n\n${data.message}`,
    );
    const subject = encodeURIComponent(`Portfolio Contact: ${data.subject}`);
    window.location.assign(
      `mailto:karthiknayak26@gmail.com?subject=${subject}&body=${body}`,
    );
    setStatus({
      type: "success",
      message: "No mail backend configured — opening your email client with your message pre-filled.",
    });
  };

  return (
    <section id="contact" className="py-20 md:py-28 lg:py-36 relative overflow-hidden">
      <div className="mx-auto max-w-5xl px-6 md:px-10 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="flex flex-col gap-8">
            <div>
              <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tight text-foreground mb-4 leading-tight">
                Have an idea? Let&apos;s build something meaningful.
              </h2>
              <p className="text-lg md:text-xl text-muted-text leading-relaxed">
                I&apos;m interested in engineering challenges, AI/ML projects,
                software development and collaborations that create real-world
                impact.
              </p>
            </div>

            <div className="space-y-5">
              {links.map((l) => {
                const Icon = l.icon;
                return (
                  <a
                    key={l.label}
                    href={l.url}
                    target={l.url.startsWith("mailto") ? undefined : "_blank"}
                    rel={l.url.startsWith("mailto") ? undefined : "noopener noreferrer"}
                    className="flex items-start gap-4 p-5 rounded-2xl border border-line/50 bg-panel/60 backdrop-blur-sm hover:border-primary/50 hover:shadow-[0_0_30px_rgba(0,255,127,0.08)] transition-all duration-300"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-line/60 bg-[color:var(--tw-text-color)]/5 shrink-0">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-display font-bold text-foreground leading-tight">{l.label}</p>
                      <p className="text-xs text-muted-text font-mono truncate max-w-xs">
                        {l.label === "Email" ? "karthiknayak26@gmail.com" : l.url}
                      </p>
                    </div>
                  </a>
                );
              })}
              {SHOW_PHONE && (
                <a href={`tel:${PHONE_NUMBER}`} className="flex items-start gap-4 p-5 rounded-2xl border border-line/50 bg-panel/60 backdrop-blur-sm hover:border-primary/50 transition-all duration-300">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-line/60 bg-[color:var(--tw-text-color)]/5 shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-foreground leading-tight">Phone</p>
                    <p className="text-xs text-muted-text font-mono">{PHONE_NUMBER}</p>
                  </div>
                </a>
              )}
            </div>
          </div>

          <div className="bg-panel/50 backdrop-blur-sm rounded-3xl border border-line/50 p-7 md:p-10 shadow-[0_0_50px_rgba(0,0,0,0.3)]">
            <div className="flex flex-col gap-3 mb-8">
              <p className="text-[10px] uppercase tracking-widest text-primary font-mono font-bold">Send a message</p>
              <h3 className="text-2xl font-display font-bold text-foreground">Get in touch</h3>
            </div>

            {status.type !== "idle" && (
              <div className={`mb-6 p-4 rounded-xl border ${
                status.type === "success"
                  ? "border-primary/30 bg-primary/5 text-primary"
                  : "border-red-500/30 bg-red-500/5 text-red-400"
              }`}>
                <div className="flex items-start gap-3">
                  {status.type === "success" ? (
                    <Send className="h-5 w-5 mt-0.5 flex-shrink-0" />
                  ) : (
                    <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
                  )}
                  <p className="text-sm text-muted-text leading-relaxed">{status.message}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="block text-[10px] uppercase tracking-widest text-muted-text font-mono font-bold">
                    Name
                  </label>
                  <input
                    {...register("name")}
                    type="text"
                    placeholder="Your name"
                    className="w-full rounded-lg border border-line/60 bg-background/30 px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all placeholder:text-muted-text/60"
                  />
                  {errors.name && (
                    <p className="text-xs text-red-400 font-mono">{errors.name.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] uppercase tracking-widest text-muted-text font-mono font-bold">
                    Email
                  </label>
                  <input
                    {...register("email")}
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-line/60 bg-background/30 px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all placeholder:text-muted-text/60"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-400 font-mono">{errors.email.message}</p>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-[10px] uppercase tracking-widest text-muted-text font-mono font-bold">
                  Subject
                </label>
                <input
                  {...register("subject")}
                  type="text"
                  placeholder="What would you like to discuss?"
                  className="w-full rounded-lg border border-line/60 bg-background/30 px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all placeholder:text-muted-text/60"
                />
                {errors.subject && (
                  <p className="text-xs text-red-400 font-mono">{errors.subject.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <label className="block text-[10px] uppercase tracking-widest text-muted-text font-mono font-bold">
                  Message
                </label>
                <textarea
                  {...register("message")}
                  rows={5}
                  placeholder="Tell me about your project or idea..."
                  className="w-full rounded-lg border border-line/60 bg-background/30 px-4 py-3 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all placeholder:text-muted-text/60"
                />
                {errors.message && (
                  <p className="text-xs text-red-400 font-mono">{errors.message.message}</p>
                )}
              </div>
              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={isSubmitting}
                className="w-full"
              >
                {isSubmitting ? (
                  "Sending…"
                ) : (
                  <>
                    Send Message <Send className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
              <p className="text-xs text-muted-text font-mono uppercase tracking-widest text-center">
                No backend configured — opens your email client
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
