import React, { useEffect } from 'react';

/**
 * Universal SEO & Schema Markup Component
 * Dynamically synchronizes document title, meta description, canonical link,
 * Open Graph / Twitter Card tags, and JSON-LD structured data in document.head.
 */
export const SEO = ({
  title,
  description,
  canonical = 'https://www.gdfa.in/',
  ogType = 'website',
  ogImage = 'https://www.gdfa.in/og-image.jpg',
  schema = null,
  breadcrumbs = null,
  keywords = 'GDFA, GDFA Gwalior, Gwalior District Football Association, GDFA Secretary, GDFA Secretary Vinay Kadam, Vinay Kadam, GDFA President, GDFA Office Bearers, MPFA, AIFF',
  noindex = false,
}) => {
  useEffect(() => {
    // 1. Update Title
    if (title) {
      document.title = title;
    }

    // Helper to set or create meta tag by attribute
    const setMetaTag = (attrName, attrValue, content) => {
      if (!content) return;
      let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, attrValue);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    // 2. Set Standard Meta Tags
    if (description) {
      setMetaTag('name', 'description', description);
    }
    if (keywords) {
      setMetaTag('name', 'keywords', keywords);
    }
    setMetaTag('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');

    // 3. Set Canonical Link
    if (canonical) {
      let canonicalEl = document.querySelector('link[rel="canonical"]');
      if (!canonicalEl) {
        canonicalEl = document.createElement('link');
        canonicalEl.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalEl);
      }
      canonicalEl.setAttribute('href', canonical);
    }

    // 4. Set Open Graph Tags
    setMetaTag('property', 'og:title', title || 'Gwalior District Football Association (GDFA)');
    setMetaTag('property', 'og:description', description || 'Official Website of Gwalior District Football Association (GDFA).');
    setMetaTag('property', 'og:url', canonical);
    setMetaTag('property', 'og:type', ogType);
    setMetaTag('property', 'og:site_name', 'Gwalior District Football Association (GDFA)');
    setMetaTag('property', 'og:locale', 'en_IN');
    if (ogImage) {
      const fullImg = ogImage.startsWith('http') ? ogImage : `https://www.gdfa.in${ogImage.startsWith('/') ? '' : '/'}${ogImage}`;
      setMetaTag('property', 'og:image', fullImg);
      setMetaTag('property', 'og:image:secure_url', fullImg);
      setMetaTag('property', 'og:image:alt', title || 'GDFA Official');
      if (fullImg.includes('og-image.jpg')) {
        setMetaTag('property', 'og:image:width', '1200');
        setMetaTag('property', 'og:image:height', '630');
        setMetaTag('property', 'og:image:type', 'image/jpeg');
      }
    }

    // 5. Set Twitter Card Tags
    setMetaTag('name', 'twitter:card', 'summary_large_image');
    setMetaTag('name', 'twitter:title', title || 'Gwalior District Football Association (GDFA)');
    setMetaTag('name', 'twitter:description', description || 'Official Website of Gwalior District Football Association (GDFA).');
    if (ogImage) {
      const fullImg = ogImage.startsWith('http') ? ogImage : `https://www.gdfa.in${ogImage.startsWith('/') ? '' : '/'}${ogImage}`;
      setMetaTag('name', 'twitter:image', fullImg);
      setMetaTag('name', 'twitter:image:alt', title || 'GDFA Official');
    }

    // 6. Inject JSON-LD Structured Data
    const scriptId = 'page-structured-data-jsonld';
    let scriptEl = document.getElementById(scriptId);
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const schemasToInject = [];

    // Optional BreadcrumbList Schema
    if (breadcrumbs && Array.isArray(breadcrumbs) && breadcrumbs.length > 0) {
      schemasToInject.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((b, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: b.name,
          item: b.url.startsWith('http') ? b.url : `https://www.gdfa.in${b.url.startsWith('/') ? '' : '/'}${b.url}`,
        })),
      });
    }

    // Custom Page Schema
    if (schema) {
      if (Array.isArray(schema)) {
        schemasToInject.push(...schema);
      } else {
        schemasToInject.push(schema);
      }
    }

    if (schemasToInject.length > 0) {
      scriptEl.textContent = JSON.stringify(schemasToInject.length === 1 ? schemasToInject[0] : {
        '@context': 'https://schema.org',
        '@graph': schemasToInject,
      });
    } else {
      scriptEl.textContent = '';
    }
  }, [title, description, canonical, ogType, ogImage, schema, breadcrumbs, keywords, noindex]);

  return null;
};

