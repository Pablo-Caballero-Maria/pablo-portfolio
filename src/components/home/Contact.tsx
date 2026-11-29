import { profile } from "@/content/profile";

import { Download } from "lucide-react";
import { ContactForm } from "./ContactForm";
import { CopyButton } from "./CopyButton";

/** A row of the contact list, a shade lighter than the section (which is ink on bg, reversed). */
const row = "rounded-lg bg-[color-mix(in_srgb,var(--color-bg)_8%,var(--color-ink))] px-4 py-3";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line bg-ink text-bg">
      <div className="mx-auto grid max-w-page gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-20">
        <div>
          <p className="font-mono text-xs tracking-[.12em] text-[color-mix(in_srgb,var(--color-bg)_65%,var(--color-accent))] uppercase">
            Contact
          </p>
          <h2 id="contact-title" className="mt-2 font-display text-4xl font-bold tracking-tight">
            Let&apos;s work on something that matters.
          </h2>
          <p className="mt-4 max-w-[45ch] text-[color-mix(in_srgb,var(--color-bg)_75%,var(--color-ink))]">
            Open to master&apos;s programs, research positions and data-science roles in health and
            biomedicine.
          </p>
          <a
            href={profile.cv.href}
            download={profile.cv.downloadName}
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-bg px-5 py-3 font-semibold text-ink hover:opacity-90"
          >
            <Download className="h-4 w-4" />
            Download CV (PDF)
          </a>
        </div>
        <ul className="grid gap-3 self-center">
          <li className={`flex flex-wrap items-center justify-between gap-3 ${row}`}>
            <div className="min-w-0">
              <p className="font-mono text-[11px] tracking-wider uppercase opacity-70">Email</p>
              <a
                href={`mailto:${profile.email}`}
                className="font-medium break-all select-all hover:underline"
              >
                {profile.email}
              </a>
            </div>
            <CopyButton
              text={profile.email}
              what="email address"
              className="rounded-md border border-[color-mix(in_srgb,var(--color-bg)_30%,var(--color-ink))] px-3 py-1.5 text-xs font-semibold"
            />
          </li>
          <li className={`flex flex-wrap items-center justify-between gap-3 ${row}`}>
            <div className="min-w-0">
              <p className="font-mono text-[11px] tracking-wider uppercase opacity-70">Location</p>
              <p className="font-medium">{profile.location}</p>
            </div>
          </li>
          <li>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-between font-semibold hover:opacity-90 ${row}`}
            >
              <span>{profile.github.replace("https://", "")}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>
        <ContactForm to={profile.email} />
      </div>
    </section>
  );
}
