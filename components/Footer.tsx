import Link from "next/link";

const COLUMNS = [
  {
    heading: "Event",
    links: [
      { label: "About", href: "/#about" },
      { label: "Timeline", href: "/#timeline" },
      { label: "Prizes", href: "/#prizes" },
      { label: "Sponsors", href: "/#sponsors" },
    ],
  },
  {
    heading: "Arenas",
    links: [
      { label: "Tracks", href: "/#tracks" },
      { label: "Themes", href: "/#themes" },
      { label: "Open Innovation", href: "/#tracks" },
      { label: "Zero Hour", href: "/#top" },
    ],
  },
  {
    heading: "Participate",
    links: [
      { label: "Register", href: "/register" },
      { label: "ID Card", href: "/#id-card" },
      { label: "Schedule", href: "/#timeline" },
      { label: "Prizes & Awards", href: "/#prizes" },
    ],
  },
  {
    heading: "Tracks",
    links: [
      { label: "Web Development", href: "/#tracks" },
      { label: "App Development", href: "/#tracks" },
      { label: "AI / ML", href: "/#tracks" },
      { label: "Blockchain", href: "/#tracks" },
      { label: "Cybersecurity", href: "/#tracks" },
    ],
  },
  {
    heading: "Contact",
    links: [
      { label: "hello@loveforcode.in", href: "mailto:hello@loveforcode.in" },
      { label: "NIT Patna, Bihar", href: "/#about" },
      { label: "12–14 Feb 2027", href: "/#timeline" },
    ],
  },
];

const SOCIALS = [
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
      </svg>
    ),
  },
  {
    name: "X",
    href: "https://x.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 3H21.31L14.61 10.66L22.5 21H16.32L11.48 14.67L5.94 21H2.87L10.04 12.8L2.5 3H8.84L13.21 8.78L18.244 3ZM17.17 19.16H18.87L7.9 4.74H6.08L17.17 19.16Z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: "https://github.com",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2.5C6.75 2.5 2.5 6.75 2.5 12C2.5 16.2 5.22 19.76 8.99 21.02C9.46 21.1 9.64 20.82 9.64 20.57C9.64 20.34 9.63 19.6 9.62 18.81C7 19.38 6.42 17.69 6.42 17.69C5.99 16.59 5.37 16.3 5.37 16.3C4.51 15.72 5.44 15.73 5.44 15.73C6.39 15.8 6.89 16.71 6.89 16.71C7.73 18.15 9.1 17.73 9.66 17.49C9.75 16.88 9.99 16.46 10.26 16.22C8.15 15.98 5.93 15.17 5.93 11.53C5.93 10.49 6.3 9.64 6.91 8.98C6.81 8.74 6.48 7.77 7 6.46C7 6.46 7.8 6.2 9.62 7.43C10.38 7.22 11.19 7.11 12 7.11C12.81 7.11 13.62 7.22 14.38 7.43C16.2 6.2 17 6.46 17 6.46C17.52 7.77 17.19 8.74 17.09 8.98C17.7 9.64 18.07 10.49 18.07 11.53C18.07 15.18 15.85 15.98 13.73 16.21C14.07 16.5 14.37 17.08 14.37 17.97C14.37 19.24 14.36 20.26 14.36 20.57C14.36 20.82 14.53 21.11 15.02 21.02C18.78 19.76 21.5 16.2 21.5 12C21.5 6.75 17.25 2.5 12 2.5Z" />
      </svg>
    ),
  },
];

export function Footer({ compact = false }: { compact?: boolean }) {
  return (
    <footer className="footer-shell" aria-label="Footer">
      <div className="wrap">
        {compact ? null : (
          <nav className="footer-grid" aria-label="Footer navigation">
            {COLUMNS.map((col) => (
              <div key={col.heading} className="footer-col">
                <h4>{col.heading}</h4>
                <ul>
                  {col.links.map((item) => (
                    <li key={item.label}>
                      {item.href.startsWith("/") ? (
                        <Link href={item.href}>{item.label}</Link>
                      ) : (
                        <a href={item.href}>{item.label}</a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        )}

        <div className="footer-meta-bar">
          <div className="footer-meta-copy">
            <p>
              Web &amp; Coding Club, NIT Patna, Ashok Rajpath, Patna, Bihar
              800005, India.
            </p>
            <p>© 2027 Love For Code 2.0. All rights reserved.</p>
          </div>

          <div className="footer-socials" aria-label="Social links">
            {SOCIALS.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="footer-social-btn"
                aria-label={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-watermark-wrap" aria-hidden="true">
        <span className="footer-watermark">LoveForCode</span>
      </div>
    </footer>
  );
}
