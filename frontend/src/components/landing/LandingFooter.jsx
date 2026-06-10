import { Link } from 'react-router-dom';
import { LANDING_FOOTER_LINKS } from '../../lib/landingContent';

export default function LandingFooter() {
  return (
    <footer className="border-t border-line bg-surface py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-primary text-sm font-bold text-white">
                S
              </div>
              <span className="font-display text-lg font-bold text-ink">Splitly</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm text-ink-secondary">
              Collaborative expense platform for groups that split fairly and settle transparently.
            </p>
          </div>

          {Object.entries(LANDING_FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-ink-muted">{title}</p>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith('#') ? (
                      <a href={link.href} className="text-sm text-ink-secondary transition-colors hover:text-brand-600">
                        {link.label}
                      </a>
                    ) : (
                      <Link to={link.href} className="text-sm text-ink-secondary transition-colors hover:text-brand-600">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-10 border-t border-line pt-6 text-center text-xs text-ink-muted">
          © 2025 Splitly — Collaborative Expense Platform. Built with React + Spring Boot.
        </p>
      </div>
    </footer>
  );
}
