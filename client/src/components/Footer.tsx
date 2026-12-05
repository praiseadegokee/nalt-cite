import { useState } from 'react';
import { Link } from 'wouter';
import { Mail, MapPin } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

type PolicyType = 'privacy' | 'terms' | 'cookies' | null;

const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    href: import.meta.env.VITE_FACEBOOK_URL || 'https://www.facebook.com',
    icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fillRule="evenodd"
          d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
  {
    name: 'Twitter (X)',
    href: import.meta.env.VITE_TWITTER_URL || 'https://x.com',
    icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: import.meta.env.VITE_LINKEDIN_URL || 'https://www.linkedin.com',
    icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fillRule="evenodd"
          d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    href: import.meta.env.VITE_TIKTOK_URL || 'https://www.tiktok.com',
    icon: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
      </svg>
    ),
  },
];

const POLICY_COPY: Record<Exclude<PolicyType, null>, { title: string; body: string }> = {
  privacy: {
    title: 'Privacy Policy',
    body: 'NALT Cite collects no personal registration data for public citation generation, glossary lookups, FAQ browsing, or resource downloads. Chat conversations in the AI Research Studio are scoped to a browser-local session identifier stored solely on your device.',
  },
  terms: {
    title: 'Terms of Service',
    body: 'NALT Cite provides automated citation formatting tools and AI-assisted research guidance grounded in the Nigerian Association of Law Teachers (NALT) Uniform Format and Citation Guide. Users remain responsible for final academic proofreading before submission.',
  },
  cookies: {
    title: 'Cookie Policy',
    body: 'NALT Cite uses minimal local storage for your AI Research Studio session history and strictly necessary HttpOnly session cookies when administrators authenticate. No third-party advertising or tracking cookies are used.',
  },
};

export default function Footer() {
  const [activePolicy, setActivePolicy] = useState<PolicyType>(null);

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Column 1: About */}
          <div>
            <h3 className="text-white font-serif font-semibold text-lg mb-4">About NALT Cite</h3>
            <p className="text-sm mb-5 text-slate-400 leading-relaxed">
              The digital research and citation platform built around the Nigerian Association of Law Teachers (NALT) Uniform Format and Citation Guide for Nigerian legal scholarship.
            </p>
            <div className="flex items-center space-x-4">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-serif font-semibold text-lg mb-4">Quick Links</h3>
            <nav className="flex flex-col space-y-2">
              <Link href="/">
                <span className="text-slate-400 hover:text-white text-sm cursor-pointer transition-colors">Home</span>
              </Link>
              <Link href="/generate">
                <span className="text-slate-400 hover:text-white text-sm cursor-pointer transition-colors">Citation Generator</span>
              </Link>
              <Link href="/chat">
                <span className="text-slate-400 hover:text-white text-sm cursor-pointer transition-colors">AI Research Studio</span>
              </Link>
              <Link href="/glossary">
                <span className="text-slate-400 hover:text-white text-sm cursor-pointer transition-colors">Legal Glossary</span>
              </Link>
              <Link href="/faq">
                <span className="text-slate-400 hover:text-white text-sm cursor-pointer transition-colors">FAQ</span>
              </Link>
              <Link href="/blog">
                <span className="text-slate-400 hover:text-white text-sm cursor-pointer transition-colors">Blog</span>
              </Link>
              <Link href="/about">
                <span className="text-slate-400 hover:text-white text-sm cursor-pointer transition-colors">About</span>
              </Link>
            </nav>
          </div>

          {/* Column 3: Resources */}
          <div>
            <h3 className="text-white font-serif font-semibold text-lg mb-4">Resources</h3>
            <nav className="flex flex-col space-y-2">
              <a
                href="/api/downloads/complete-guide"
                download
                className="text-slate-400 hover:text-white text-sm transition-colors"
              >
                Download Complete Guide
              </a>
              <a
                href="/api/downloads/citation-quick-reference"
                download
                className="text-slate-400 hover:text-white text-sm transition-colors"
              >
                Quick Reference Sheet
              </a>
              <Link href="/resources">
                <span className="text-slate-400 hover:text-white text-sm cursor-pointer transition-colors">Academic Word Templates</span>
              </Link>
              <a
                href="/api/downloads/citation-checklist"
                download
                className="text-slate-400 hover:text-white text-sm transition-colors"
              >
                Proofreading Checklist
              </a>
              <Link href="/resources">
                <span className="text-slate-400 hover:text-white text-sm cursor-pointer transition-colors">All Research Resources</span>
              </Link>
            </nav>
          </div>

          {/* Column 4: Contact Us */}
          <div>
            <h3 className="text-white font-serif font-semibold text-lg mb-4">Contact Us</h3>
            <address className="not-italic text-sm text-slate-400 space-y-2.5">
              <p className="font-semibold text-white">NALT Cite</p>
              <p className="text-slate-400">Nigerian Legal Citation &amp; Research Platform</p>
              <p className="flex items-center">
                <MapPin className="h-4 w-4 mr-2 shrink-0 text-slate-400" />
                <span>Nigeria</span>
              </p>
              <p className="flex items-center">
                <Mail className="h-4 w-4 mr-2 shrink-0 text-slate-400" />
                <a
                  href="mailto:contact@naltcite.org"
                  className="hover:text-white transition-colors"
                >
                  contact@naltcite.org
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-sm text-slate-400">
          <p>&copy; {new Date().getFullYear()} NALT Cite. All rights reserved.</p>
          <div className="mt-3 flex flex-wrap justify-center gap-x-6 gap-y-2">
            <button
              type="button"
              onClick={() => setActivePolicy('privacy')}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setActivePolicy('terms')}
              className="hover:text-white transition-colors"
            >
              Terms of Service
            </button>
            <button
              type="button"
              onClick={() => setActivePolicy('cookies')}
              className="hover:text-white transition-colors"
            >
              Cookie Policy
            </button>
            {import.meta.env.DEV && (
              <Link href="/admin">
                <span className="hover:text-white cursor-pointer opacity-60">Admin</span>
              </Link>
            )}
          </div>
        </div>
      </div>

      <Dialog open={Boolean(activePolicy)} onOpenChange={(open) => !open && setActivePolicy(null)}>
        <DialogContent className="max-w-md">
          {activePolicy && (
            <>
              <DialogHeader>
                <DialogTitle className="font-serif text-lg text-[#1c3877]">
                  {POLICY_COPY[activePolicy].title}
                </DialogTitle>
                <DialogDescription className="text-slate-600 pt-2 leading-relaxed text-justify">
                  {POLICY_COPY[activePolicy].body}
                </DialogDescription>
              </DialogHeader>
            </>
          )}
        </DialogContent>
      </Dialog>
    </footer>
  );
}
