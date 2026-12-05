import { useEffect } from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
}

export const useSEO = ({
  title = "NALT Cite - Nigerian Legal Citation Generator & Assistant",
  description = "Professional legal citation generator for Nigerian law. Create accurate NALT format citations for cases, statutes, books, and journal articles. AI-powered legal writing assistant for law students and practitioners.",
  keywords = "NALT citation, Nigerian law citation, legal citation generator, NALT format, Nigerian legal writing, law citation tool, legal research Nigeria, NALT guide, citation assistant, legal bibliography",
  canonicalUrl,
  ogImage = "/images/nalt-cite-logo.png"
}: SEOProps) => {
  useEffect(() => {
    // Update title
    document.title = title;

    // Update or create meta tags
    const updateMetaTag = (name: string, content: string, property = false) => {
      const attribute = property ? 'property' : 'name';
      let meta = document.querySelector(`meta[${attribute}="${name}"]`);
      
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attribute, name);
        document.head.appendChild(meta);
      }
      
      meta.setAttribute('content', content);
    };

    // Basic meta tags
    updateMetaTag('description', description);
    updateMetaTag('keywords', keywords);

    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const resolvedOgImage = ogImage.startsWith('http') ? ogImage : `${origin}${ogImage}`;
    const resolvedCanonical = canonicalUrl
      ? canonicalUrl.startsWith('http')
        ? canonicalUrl
        : `${origin}${canonicalUrl.startsWith('/') ? canonicalUrl : `/${canonicalUrl}`}`
      : typeof window !== 'undefined'
        ? `${origin}${window.location.pathname}`
        : '';

    // Open Graph tags
    updateMetaTag('og:title', title, true);
    updateMetaTag('og:description', description, true);
    updateMetaTag('og:image', resolvedOgImage, true);
    
    // Twitter tags
    updateMetaTag('twitter:title', title, true);
    updateMetaTag('twitter:description', description, true);
    updateMetaTag('twitter:image', resolvedOgImage, true);

    // Canonical URL
    if (resolvedCanonical) {
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', resolvedCanonical);
      
      // Also update Open Graph URL
      updateMetaTag('og:url', resolvedCanonical, true);
      updateMetaTag('twitter:url', resolvedCanonical, true);
    }
  }, [title, description, keywords, canonicalUrl, ogImage]);
};