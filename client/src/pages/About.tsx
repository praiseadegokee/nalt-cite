import { Link } from 'wouter';
import {
  Scale,
  BookOpen,
  ShieldCheck,
  GraduationCap,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Library,
} from 'lucide-react';
import { useSEO } from '@/hooks/use-seo';

export default function About() {
  useSEO({
    title: 'About NALT Cite - Nigerian Legal Citation & Research Platform',
    description:
      'Learn about NALT Cite, a dedicated academic tool built to simplify the Nigerian Association of Law Teachers (NALT) Uniform Format and Citation Guide for law students, lecturers, and practitioners.',
    keywords:
      'About NALT Cite, Nigerian legal citation, NALT Uniform Format, Nigerian law students, legal research Nigeria',
    canonicalUrl: '/about',
  });

  return (
    <div className="bg-[#F8FAFC] min-h-screen py-8 sm:py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Editorial Header Banner */}
        <div className="bg-[#1c3877] text-white rounded-2xl p-6 sm:p-12 shadow-xs relative overflow-hidden">
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-blue-100 text-xs font-semibold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>About NALT Cite</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight text-white leading-tight">
              Built to Make Nigerian Legal Referencing Clear and Effortless
            </h1>

            <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed max-w-2xl text-justify">
              NALT Cite brings together automated citation formatting, plain-English rule guidance from official citation manuals, academic templates, and a comprehensive legal glossary in one calm workspace for Nigerian legal scholarship.
            </p>
          </div>

          <div className="hidden lg:block absolute -right-6 -bottom-8 opacity-10 text-white pointer-events-none font-serif text-[190px] font-black select-none leading-none">
            §
          </div>
        </div>

        {/* Mission & Purpose */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
            <span className="text-xs font-serif font-bold text-[#1c3877] uppercase tracking-wider">
              Why NALT Cite Exists
            </span>
            <h2 className="text-2xl font-serif font-bold text-slate-900">
              Eliminating Citation Guesswork in Legal Research
            </h2>
            <div className="space-y-4 text-sm text-slate-700 leading-relaxed text-justify">
              <p>
                Every Nigerian law student, graduate researcher, and academic writer encounters the strict formatting conventions of the <strong>Nigerian Association of Law Teachers (NALT) Uniform Format and Citation Guide</strong>. From knowing when to italicize party names and preserve square brackets in <em>NWLR</em> citations to inverting author surnames in a bibliography or formatting an un-paragraphed single-spaced abstract, small punctuation mistakes often undermine months of substantive legal research.
              </p>
              <p>
                NALT Cite was created to remove that friction. Instead of flipping through dozens of PDF pages to verify whether <em>ibid.</em> applies, how to pinpoint a section of an uncodified Act, or what margin width is required for faculty binding, researchers can format citations immediately, download pre-configured Word templates, and ask specific referencing questions with direct manual references.
              </p>
            </div>
          </div>

          {/* Core Pillars */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5">
            <span className="text-xs font-serif font-bold text-[#1c3877] uppercase tracking-wider">
              Standards &amp; Coverage
            </span>
            <h3 className="text-lg font-serif font-bold text-slate-900">
              Grounded in Official Guides
            </h3>

            <ul className="space-y-3.5 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                <span>
                  <strong>NALT Bluebook (2021 Series No. 2):</strong> Covers Parts 1–4, from degree chapter structure to footnote &amp; journal submission rules.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                <span>
                  <strong>OSCOLA (4th Edition):</strong> Available for comparative Commonwealth, UK, EU, and international law referencing.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                <span>
                  <strong>123+ Glossary Terms &amp; 171+ FAQs:</strong> Practical explanations of Latin legal maxims, abbreviations, and faculty formatting rules.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                <span>
                  <strong>Ready Word Templates:</strong> Pre-set A4 layouts with exact NALT margins for LL.B. long essays and LL.M. dissertations.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Who It Is Built For */}
        <div className="space-y-6">
          <div className="border-b border-slate-200 pb-4">
            <span className="text-xs font-serif font-bold text-slate-900 uppercase tracking-wider">
              Who Uses NALT Cite
            </span>
            <h2 className="text-2xl font-serif font-bold text-slate-900 mt-1">
              Designed for Every Stage of Nigerian Legal Writing
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#1c3877]/10 text-[#1c3877] flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-base font-serif font-bold text-slate-900">
                LL.B. Long Essay Students
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed text-justify">
                Structure five-chapter undergraduate projects accurately, generate clean footnotes and bibliographies, and download ready-to-write Word templates.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#1c3877]/10 text-[#1c3877] flex items-center justify-center">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="text-base font-serif font-bold text-slate-900">
                LL.M. &amp; Ph.D. Researchers
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed text-justify">
                Verify postgraduate dissertation preliminaries, single-spaced en-blocked abstracts, statutory citations, and cross-references before oral defence.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#1c3877]/10 text-[#1c3877] flex items-center justify-center">
                <Scale className="w-5 h-5" />
              </div>
              <h3 className="text-base font-serif font-bold text-slate-900">
                Moot &amp; Law School Aspirants
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed text-justify">
                Format Supreme Court, Court of Appeal, and unreported Federal High Court authorities cleanly for memorials, seminar papers, and briefs.
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#1c3877]/10 text-[#1c3877] flex items-center justify-center">
                <Library className="w-5 h-5" />
              </div>
              <h3 className="text-base font-serif font-bold text-slate-900">
                Lecturers &amp; Journal Authors
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed text-justify">
                Follow NALT Part Four journal formatting conventions cleanly when preparing peer-reviewed manuscripts and law faculty publications.
              </p>
            </div>
          </div>
        </div>

        {/* Academic Note + Contact */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h3 className="text-lg font-serif font-bold text-slate-900">
              Independent Academic Utility &amp; Contact
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify">
              NALT Cite is an independent digital reference platform built to support adherence to the NALT Uniform Format and Citation Guide. Researchers should always confirm any faculty-specific style variations with their project supervisor or journal editor. Have feedback or corrections? Reach us at{' '}
              <a href="mailto:contact@naltcite.org" className="text-[#1c3877] font-semibold hover:underline">
                contact@naltcite.org
              </a>.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/generate"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1c3877] hover:bg-[#0f2047] text-white text-xs font-semibold transition-colors"
            >
              <Scale className="w-3.5 h-3.5" />
              <span>Citation Generator</span>
            </Link>
            <Link
              href="/chat"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#1c3877]" />
              <span>Ask Assistant</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
