import { useState } from 'react';
import { UseFormReturn } from 'react-hook-form';
import { Search, Loader2, CheckCircle2, AlertCircle, Scale, BookOpen, Globe, FileText, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { CitationFormValues } from '@/hooks/citation/useCitationForm';

interface AutoCiteResult {
  detectedType: 'doi' | 'isbn' | 'url' | 'statute';
  sourceType: 'journalArticle' | 'book' | 'onlineSource' | 'statute';
  provider: string;
  summary: string;
  fields: Record<string, any>;
  missingFields: string[];
}

interface AutoCiteBarProps {
  form: UseFormReturn<CitationFormValues>;
  onAutoFilled: (values: CitationFormValues) => void;
}

const QUICK_STATUTES = [
  'CFRN 1999',
  'CAMA 2020',
  'Evidence Act 2011',
  'ACJA 2015',
  "Child's Rights Act 2003",
  'Electoral Act 2022',
];

const SOURCE_LABELS: Record<AutoCiteResult['sourceType'], { label: string; icon: typeof FileText }> = {
  journalArticle: { label: 'Journal Article', icon: FileText },
  book: { label: 'Book', icon: BookOpen },
  onlineSource: { label: 'Online Source', icon: Globe },
  statute: { label: 'Nigerian Statute', icon: Scale },
};

export default function AutoCiteBar({ form, onAutoFilled }: AutoCiteBarProps) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AutoCiteResult | null>(null);
  const { toast } = useToast();

  const applyResultToForm = (data: AutoCiteResult) => {
    const current = form.getValues();
    const nextValues: CitationFormValues = {
      ...current,
      // Clear common cross-type fields so previous lookups don't bleed through
      authors: [],
      title: '',
      year: '',
      edition: '',
      publisher: '',
      page: '',
      journalTitle: '',
      volume: '',
      issue: '',
      startPage: '',
      endPage: '',
      doi: '',
      statuteTitle: '',
      cap: '',
      jurisdiction: '',
      section: '',
      websiteTitle: '',
      url: '',
      webAddress: '',
      accessDate: '',
      isOnlineSource: false,
      ...data.fields,
      sourceType: data.sourceType,
    };

    form.reset(nextValues);
    onAutoFilled(nextValues);
    setResult(data);
    setError(null);

    toast({
      title: `Filled from ${data.provider}`,
      description: `Switched to ${SOURCE_LABELS[data.sourceType].label} and updated your live citation preview.`,
    });
  };

  const runLookup = async (rawInput: string) => {
    const trimmed = rawInput.trim();
    if (!trimmed) {
      setError('Paste a DOI, ISBN, web link, or Nigerian statute name first.');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch('/api/auto-cite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: trimmed }),
      });

      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(payload.message || 'Could not extract details from that input.');
        return;
      }

      applyResultToForm(payload as AutoCiteResult);
    } catch {
      setError('Network error while looking up citation details. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runLookup(query);
  };

  const handleQuickStatute = (alias: string) => {
    setQuery(alias);
    runLookup(alias);
  };

  const SourceIcon = result ? SOURCE_LABELS[result.sourceType].icon : Search;

  return (
    <div className="bg-white rounded-xl border border-[#1c3877]/20 shadow-xs p-5 space-y-3.5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-serif font-bold text-[#1c3877]">
            Quick Auto-Fill
          </h2>
          <p className="text-xs text-slate-500">
            Paste a DOI, book ISBN, web link, Nigerian statute, or paper/book title to pre-fill the form automatically.
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 text-[10px] font-medium text-slate-500">
          <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200">DOI</span>
          <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200">ISBN</span>
          <span className="px-2 py-0.5 rounded bg-slate-100 border border-slate-200">URL</span>
          <span className="px-2 py-0.5 rounded bg-blue-50 text-[#1c3877] border border-blue-100">Statutes</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <Input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (error) setError(null);
            }}
            placeholder="e.g., 10.1038/nature14539, 9780140449136, https://..., CAMA 2020, or paper title"
            className="pl-9 pr-8 h-10 text-xs sm:text-sm bg-slate-50 border-slate-200 focus-visible:ring-[#1c3877]"
            disabled={loading}
          />
          {query && !loading && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setError(null);
                setResult(null);
              }}
              aria-label="Clear lookup input"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <Button
          type="submit"
          disabled={loading || !query.trim()}
          className="h-10 px-5 bg-[#1c3877] hover:bg-[#0f2047] text-white text-xs font-semibold shrink-0"
        >
          {loading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 mr-2 animate-spin" />
              <span>Looking up…</span>
            </>
          ) : (
            <span>Auto-Fill</span>
          )}
        </Button>
      </form>

      {/* Quick Nigerian Statute Pills */}
      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
        <span className="text-[11px] text-slate-500 mr-1">Quick statutes:</span>
        {QUICK_STATUTES.map((alias) => (
          <button
            key={alias}
            type="button"
            disabled={loading}
            onClick={() => handleQuickStatute(alias)}
            className="text-[11px] px-2.5 py-1 rounded-full bg-slate-50 hover:bg-[#1c3877] text-slate-700 hover:text-white border border-slate-200 hover:border-[#1c3877] transition-colors font-medium"
          >
            {alias}
          </button>
        ))}
      </div>

      {/* Error State */}
      {error && (
        <div className="flex items-start gap-2 rounded-lg bg-red-50 border border-red-200 px-3 py-2.5 text-xs text-red-700">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Success / Missing Fields Nudge */}
      {result && (
        <div className="rounded-lg bg-emerald-50/70 border border-emerald-200 px-3.5 py-2.5 text-xs space-y-1.5">
          <div className="flex items-center gap-2 text-emerald-800 font-medium">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
            <SourceIcon className="w-3.5 h-3.5 shrink-0 text-emerald-700" />
            <span className="truncate">
              Filled <strong>{SOURCE_LABELS[result.sourceType].label}</strong> from {result.provider}:{' '}
              <span className="italic">{result.summary}</span>
            </span>
          </div>
          {result.missingFields.length > 0 && (
            <p className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200/80 rounded px-2.5 py-1">
              Double-check below: {result.missingFields.join(' · ')}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
