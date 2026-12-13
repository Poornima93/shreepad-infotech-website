import type { ReactNode } from "react";

type SocialPlatform = "Instagram" | "Facebook" | "LinkedIn" | "Twitter";

const socialLinks: { name: SocialPlatform; href: string; icon: ReactNode }[] = [
  { name: "Instagram", href: "https://www.instagram.com/", icon: <InstagramIcon /> },
  { name: "Facebook", href: "https://www.facebook.com/", icon: <FacebookIcon /> },
  { name: "LinkedIn", href: "https://www.linkedin.com/", icon: <LinkedInIcon /> },
  { name: "Twitter", href: "https://twitter.com/", icon: <TwitterIcon /> },
];

function InstagramIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/></svg>;
}

function FacebookIcon() {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.4 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.8-.1-1.8-.2-2.7-.2-2.8 0-4.7 1.7-4.7 4.8v1.9H6.5v3.2h2.8V21h4.1Z"/></svg>;
}

function LinkedInIcon() {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.2 3.5a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.3 9.5h3.8V21H3.3V9.5Zm6.1 0H13v1.6h.1c.5-.9 1.7-1.9 3.5-1.9 3.8 0 4.5 2.4 4.5 5.5V21h-3.8v-5.6c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9V21H9.4V9.5Z"/></svg>;
}

function TwitterIcon() {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.95 4.57a10 10 0 0 1-2.82.78 4.93 4.93 0 0 0 2.16-2.72 9.9 9.9 0 0 1-3.13 1.2 4.92 4.92 0 0 0-8.39 4.48A13.96 13.96 0 0 1 1.64 3.16a4.92 4.92 0 0 0 1.52 6.57 4.9 4.9 0 0 1-2.23-.62v.06a4.93 4.93 0 0 0 3.95 4.83 4.9 4.9 0 0 1-2.22.08 4.93 4.93 0 0 0 4.6 3.42A9.9 9.9 0 0 1 0 19.6a13.96 13.96 0 0 0 7.56 2.21c9.05 0 14-7.5 14-13.99v-.63a10 10 0 0 0 2.39-2.62Z"/></svg>;
}

export default function SocialMediaRail() {
  return (
    <nav className="social-rail" aria-label="Social media links">
      {socialLinks.map(({ name, href, icon }) => (
        <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Open Shreepad Infotech on ${name}`} title={name}>
          {icon}
        </a>
      ))}
    </nav>
  );
}
