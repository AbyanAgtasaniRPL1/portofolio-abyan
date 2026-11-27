import { useState } from "react";
import type { ReactNode } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  MessageCircle,
} from "lucide-react";
import { profile } from "../data/portfolioData";

export function EditorialFooter() {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">(
    "idle",
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyState("copied");
      window.setTimeout(() => setCopyState("idle"), 2200);
    } catch {
      setCopyState("error");
    }
  };

  return (
    <footer
      className="bg-[#111111] px-5 pb-6 pt-12 text-[#F3F2EE] sm:px-8 sm:pt-16 lg:px-14"
      id="contact"
    >
      <div className="mx-auto max-w-[1440px]">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF2A2A] sm:text-xs">
          OPEN FOR OPPORTUNITIES
        </p>
        <div className="mt-5 flex flex-col justify-between gap-8 border-b border-white/25 pb-10 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-4xl uppercase leading-[0.98] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
              Mari
              <br className="sm:hidden" /> terhubung.
            </h2>
            <p className="mt-5 font-mono text-xs text-white/65 sm:text-sm">
              Punya proyek atau peluang kerja? Hubungi saya.
            </p>
          </div>

          <div className="flex flex-col items-start gap-3">
            <button
              className="inline-flex min-h-12 items-center gap-3 border border-white px-4 py-3 font-mono text-xs transition-colors hover:bg-white hover:text-[#111111]"
              onClick={copyEmail}
              type="button"
            >
              {copyState === "copied" ? (
                <Check aria-hidden="true" size={16} />
              ) : (
                <Copy aria-hidden="true" size={16} />
              )}
              {copyState === "copied"
                ? "Tersalin!"
                : copyState === "error"
                  ? "Gagal menyalin"
                  : profile.email}
            </button>
            <a
              className="font-mono text-[10px] text-white/65 underline underline-offset-4 hover:text-white"
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`}
              rel="noreferrer"
              target="_blank"
            >
              Kirim email via Gmail
            </a>
            <a
              className="inline-flex items-center gap-2 border border-white/50 px-3 py-2 font-mono text-[10px] transition-colors hover:border-white hover:bg-white hover:text-[#111111]"
              href={profile.cvUrl}
              rel="noreferrer"
              target="_blank"
            >
              <FileText aria-hidden="true" size={14} />
              Lihat CV
            </a>
            <span aria-live="polite" className="sr-only">
              {copyState === "copied"
                ? "Alamat email tersalin."
                : copyState === "error"
                  ? "Alamat email gagal disalin. Silakan kirim email langsung."
                  : ""}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-5 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[9px] uppercase tracking-[0.08em] text-white/60 sm:text-[10px]">
            © 2026 Muhammad Abyan Agtasani
          </p>
          <nav aria-label="Tautan sosial" className="flex gap-5">
            <SocialLink href={profile.githubUrl} label="GitHub">
              <Github aria-hidden="true" size={16} />
            </SocialLink>
            <SocialLink href={profile.linkedInUrl} label="LinkedIn">
              <Linkedin aria-hidden="true" size={16} />
            </SocialLink>
            <SocialLink href={profile.whatsappUrl} label="WhatsApp">
              <MessageCircle aria-hidden="true" size={16} />
            </SocialLink>
          </nav>
          <a
            className="inline-flex items-center gap-2 self-start font-mono text-[9px] uppercase tracking-[0.1em] text-white/60 hover:text-white sm:self-auto"
            href="#top"
          >
            Kembali ke atas <ArrowUpRight aria-hidden="true" size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  children,
  href,
  label,
}: {
  children: ReactNode;
  href: string;
  label: string;
}) {
  return (
    <a
      aria-label={label}
      className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.08em] text-white/75 hover:text-[#FF2A2A]"
      href={href}
      rel="noreferrer"
      target="_blank"
    >
      {children}
      {label}
      <ArrowUpRight aria-hidden="true" size={11} />
    </a>
  );
}
