"use client";

import type React from "react";
import { useRef, useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  AlertCircle,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("from_name") ?? ""),
      email: String(fd.get("from_email") ?? ""),
      subject: String(fd.get("subject") ?? ""),
      message: String(fd.get("message") ?? ""),
      website: String(fd.get("website") ?? ""),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setErrorMsg(
          typeof data.error === "string"
            ? data.error
            : "Failed to send message. Please email or chat via Zalo."
        );
        setStatus("error");
        return;
      }

      formRef.current?.reset();
      setStatus("sent");
      setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setErrorMsg("Network error. Please email me or message via Zalo.");
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-2 mb-10">
          <p className="text-xs font-mono uppercase tracking-widest text-primary">
            05 / Contact
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Let&apos;s Work Together
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl">
            Open to frontend and full-stack roles, freelance collaborations, or
            product discussions.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Direct Contact Details */}
          <div className="lg:col-span-5 space-y-3">
            <a
              href="https://zalo.me/0363630653"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-4 hover:border-primary/50 transition-colors"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-border bg-primary/10 text-primary">
                  <MessageCircle className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono text-muted-foreground">Zalo (Fastest)</p>
                  <p className="text-sm font-medium text-foreground">
                    0363630653
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
            </a>

            <a
              href="mailto:nguyenkimtuanduong@gmail.com"
              className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 hover:border-foreground/25 transition-colors"
            >
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-border bg-muted/50 text-primary">
                <Mail className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-mono text-muted-foreground">Email</p>
                <p className="text-sm font-medium text-foreground truncate">
                  nguyenkimtuanduong@gmail.com
                </p>
              </div>
            </a>

            <a
              href="tel:0363630653"
              className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 hover:border-foreground/25 transition-colors"
            >
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-border bg-muted/50 text-primary">
                <Phone className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-mono text-muted-foreground">Phone</p>
                <p className="text-sm font-medium text-foreground">0363630653</p>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-4">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-border bg-muted/50 text-primary">
                <MapPin className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-mono text-muted-foreground">Location</p>
                <p className="text-sm font-medium text-foreground">
                  Hanoi, Vietnam
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form -> /api/contact -> Google Sheets */}
          <div className="lg:col-span-7 rounded-xl border border-border bg-card p-6 sm:p-7">
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
              {/* Hidden honeypot field */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                className="sr-only"
                aria-hidden="true"
              />

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-mono text-muted-foreground mb-1.5"
                  >
                    Name
                  </label>
                  <Input
                    id="name"
                    name="from_name"
                    placeholder="Your name"
                    maxLength={100}
                    required
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-mono text-muted-foreground mb-1.5"
                  >
                    Email
                  </label>
                  <Input
                    id="email"
                    name="from_email"
                    type="email"
                    placeholder="you@example.com"
                    maxLength={200}
                    required
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-xs font-mono text-muted-foreground mb-1.5"
                >
                  Subject
                </label>
                <Input
                  id="subject"
                  name="subject"
                  placeholder="Project or role inquiry"
                  maxLength={200}
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-mono text-muted-foreground mb-1.5"
                >
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Tell me about your team or project..."
                  rows={5}
                  maxLength={3000}
                  required
                />
              </div>

              {status === "error" && (
                <p className="flex items-center gap-2 text-xs text-destructive">
                  <AlertCircle className="h-4 w-4 flex-shrink-0" />
                  {errorMsg || "Failed to send message. Please email or chat via Zalo."}
                </p>
              )}

              <Button
                type="submit"
                className="w-full h-11 rounded-lg font-medium cursor-pointer"
                disabled={status === "submitting" || status === "sent"}
              >
                {status === "sent" ? (
                  <>
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Message Sent
                  </>
                ) : status === "submitting" ? (
                  "Sending..."
                ) : (
                  <>
                    Send Message
                    <Send className="ml-2 h-4 w-4" />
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
