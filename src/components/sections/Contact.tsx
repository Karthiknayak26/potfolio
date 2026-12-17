"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, GitBranch, Link as LinkIcon, Send, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { profile, socials } from "@/data/profile";

const schema = z.object({
  name: z.string().min(2, "Please enter your name").trim(),
  email: z.string().email("Please enter a valid email").trim(),
  subject: z.string().min(3, "Subject is too short").trim(),
  message: z.string().min(10, "Message is too short").trim(),
});

type ContactFormValues = z.infer<typeof schema>;

const ICONS: Record<string, typeof Mail> = {
  mail: Mail,
  github: GitBranch,
  linkedin: LinkIcon,
};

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
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\nSubject: ${data.subject}\n\n${data.message}`,
    );
    const subject = encodeURIComponent(`Portfolio Contact: ${data.subject}`);
    window.location.assign(
      `mailto:${profile.email}?subject=${subject}&body=${body}`,
    );
    setStatus({
      type: "success",
      message: `Opening your email client with a draft to ${profile.email}.`,
    });
  };

  return (
    <section id="contact" className="py-14 md:py-20 relative">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          <div className="flex flex-col gap-6">
            <SectionHeading
              eyebrow="Contact"
              title="Let's build something meaningful."
              description="Open to AI/ML engineering roles, full-stack projects, and research collaborations."
              className="mb-2 md:mb-4"
            />

            <div className="space-y-4">
              {socials.map((s) => {
                const Icon = ICONS[s.icon] || Mail;
                const isExternal = s.url.startsWith("http");
                return (
                  <a
                    key={s.label}
                    href={s.url}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-4 p-4 md:p-5 rounded-2xl border border-line/50 bg-panel/60 backdrop-blur-sm hover:border-primary/50 transition-colors"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-primary shrink-0">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display font-bold text-foreground leading-tight">
                        {s.label}
                      </p>
                      <p className="text-sm text-muted-text truncate">
                        {s.label === "Email" ? profile.email : s.url}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          <div className="bg-panel/60 backdrop-blur-sm rounded-2xl border border-line/50 p-6 md:p-8">
            <div className="mb-6">
              <h3 className="text-2xl font-display font-bold text-foreground">
                Send a message
              </h3>
              <p className="text-sm text-muted-text mt-1">
                Compose a message below or email {profile.email} directly.
              </p>
            </div>

            {status.type !== "idle" && (
              <div
                className={`mb-6 p-4 rounded-xl border ${
                  status.type === "success"
                    ? "border-primary/30 bg-primary/5 text-primary"
                    : "border-red-500/30 bg-red-500/5 text-red-400"
                }`}
              >
                <div className="flex items-start gap-3">
                  {status.type === "success" ? (
                    <Send className="h-5 w-5 mt-0.5 shrink-0" />
                  ) : (
                    <AlertCircle className="h-5 w-5 mt-0.5 shrink-0" />
                  )}
                  <p className="text-sm text-foreground leading-relaxed">{status.message}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-muted-text">
                    Name
                  </label>
                  <input
                    {...register("name")}
                    type="text"
                    placeholder="Your name"
                    className="w-full rounded-lg border border-line/60 bg-background/40 px-4 py-2.5 text-base text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors placeholder:text-muted-text/60"
                  />
                  {errors.name && (
                    <p className="text-xs text-red-400">{errors.name.message}</p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-muted-text">
                    Email
                  </label>
                  <input
                    {...register("email")}
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-line/60 bg-background/40 px-4 py-2.5 text-base text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors placeholder:text-muted-text/60"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-400">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-muted-text">
                  Subject
                </label>
                <input
                  {...register("subject")}
                  type="text"
                  placeholder="What would you like to discuss?"
                  className="w-full rounded-lg border border-line/60 bg-background/40 px-4 py-2.5 text-base text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors placeholder:text-muted-text/60"
                />
                {errors.subject && (
                  <p className="text-xs text-red-400">{errors.subject.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-muted-text">
                  Message
                </label>
                <textarea
                  {...register("message")}
                  rows={4}
                  placeholder="Tell me about your project or opportunity..."
                  className="w-full rounded-lg border border-line/60 bg-background/40 px-4 py-2.5 text-base text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors placeholder:text-muted-text/60"
                />
                {errors.message && (
                  <p className="text-xs text-red-400">{errors.message.message}</p>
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
                  "Opening email app…"
                ) : (
                  <>
                    Compose Email <Send className="h-4 w-4" />
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
