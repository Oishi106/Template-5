import { FiGithub, FiLinkedin, FiFacebook, FiMail, FiArrowUp } from 'react-icons/fi';
import { profile, navLinks } from '../data/portfolio';

export function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative px-6 pb-12 pt-16">
      <div className="mx-auto max-w-7xl">
        <div className="gradient-border rounded-3xl glass p-8 sm:p-10">
          <div className="flex flex-col items-center justify-between gap-8 sm:flex-row">
            <div className="text-center sm:text-left">
              <div className="flex items-center justify-center gap-2 sm:justify-start">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-soft-gradient text-xs font-bold text-space">
                  AV
                </span>
                <span className="text-lg font-semibold text-ink">{profile.name}</span>
              </div>
              <p className="mt-3 max-w-sm text-sm text-ink-muted">
                Computer Science & Engineering student building futuristic software. Open to
                Summer 2026 internships.
              </p>
            </div>

            <div className="flex items-center gap-3">
              {[
                { icon: FiGithub, href: profile.socials.github, label: 'GitHub' },
                { icon: FiLinkedin, href: profile.socials.linkedin, label: 'LinkedIn' },
                { icon: FiFacebook, href: profile.socials.facebook, label: 'Facebook' },
                { icon: FiMail, href: `mailto:${profile.email}`, label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full glass text-ink-muted transition-all hover:scale-110 hover:text-accent-cyan"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 border-t border-white/5 pt-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' })}
                className="text-xs text-ink-muted transition-colors hover:text-ink"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 sm:flex-row">
            <p className="text-xs text-ink-muted">
              © {new Date().getFullYear()} {profile.name}. Designed & built with intent.
            </p>
            <button
              onClick={scrollTop}
              className="group inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs font-medium text-ink-muted transition-colors hover:text-ink"
            >
              Back to top
              <FiArrowUp className="transition-transform group-hover:-translate-y-0.5" size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
