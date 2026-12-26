import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { certificates } from "@/data/certificates";

export default function Certificates() {
  return (
    <section
      id="certificates"
      className="py-16 sm:py-24 border-b border-border/70 bg-muted/20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-2 mb-10">
          <p className="text-xs font-mono uppercase tracking-widest text-primary">
            04 / Credentials
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Certificates
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl">
            Verified coursework across web development, UX research &amp;
            design, and software engineering fundamentals.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert) => (
            <article
              key={cert.id}
              className="flex flex-col rounded-xl border border-border bg-card overflow-hidden hover:border-foreground/25 transition-colors"
            >
              <div className="relative aspect-[16/10] w-full border-b border-border/70 bg-muted/40 p-4">
                <div className="relative h-full w-full">
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground mb-2">
                  <span>{cert.issuer}</span>
                  <span>{cert.date}</span>
                </div>

                <h3 className="text-base font-semibold tracking-tight text-foreground leading-snug mb-3 flex-1">
                  {cert.title}
                </h3>

                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-primary hover:underline underline-offset-4 pt-2 border-t border-border/70"
                >
                  Verify credential
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
