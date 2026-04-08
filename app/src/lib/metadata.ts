// SEO Metadata for Portfolio
export const siteMetadata = {
  title: 'Celia.co - خبير فصل ألوان وتصميم طباعة',
  description: 'خدمات احترافية لفصل الألوان وتحضير الملفات للطباعة. أكثر من 500 تصميم مفصول بدقة عالية. توفير 30% من تكاليف الطباعة.',
  keywords: [
    'فصل ألوان',
    'طباعة سلك سكرين',
    'تصميم جرافيكي',
    'CMYK',
    'فصل ألوان احترافي',
    'تحضير ملفات طباعة',
    'تصميم تيشرت',
    'شعارات',
    'هوية بصرية',
    'طباعة عالية الجودة',
  ],
  author: 'سيد العزامي',
  url: 'https://celia.co',
  image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&h=630&fit=crop',
  locale: 'ar_SA',
  type: 'website',
};

export const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Celia.co',
  description: siteMetadata.description,
  url: siteMetadata.url,
  image: siteMetadata.image,
  priceRange: '$$',
  areaServed: {
    '@type': 'Country',
    name: 'SA',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'Customer Service',
    availableLanguage: ['ar', 'en'],
  },
  sameAs: [
    'https://www.facebook.com/celia.co',
    'https://www.instagram.com/celia.co',
    'https://www.linkedin.com/company/celia-co',
  ],
};

export const ogMetaTags = {
  'og:title': siteMetadata.title,
  'og:description': siteMetadata.description,
  'og:image': siteMetadata.image,
  'og:url': siteMetadata.url,
  'og:type': siteMetadata.type,
  'og:locale': siteMetadata.locale,
};

export const twitterMetaTags = {
  'twitter:card': 'summary_large_image',
  'twitter:title': siteMetadata.title,
  'twitter:description': siteMetadata.description,
  'twitter:image': siteMetadata.image,
};

// Generate meta tags for individual pages
export function generatePageMetadata(
  pageTitle: string,
  pageDescription: string,
  pageKeywords?: string[]
) {
  return {
    title: `${pageTitle} | ${siteMetadata.title}`,
    description: pageDescription,
    keywords: [...siteMetadata.keywords, ...(pageKeywords || [])],
  };
}

// Generate breadcrumb schema
export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

// Generate article schema
export function generateArticleSchema(article: {
  title: string;
  description: string;
  image: string;
  datePublished: string;
  dateModified?: string;
  author: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.description,
    image: article.image,
    datePublished: article.datePublished,
    dateModified: article.dateModified || article.datePublished,
    author: {
      '@type': 'Person',
      name: article.author,
    },
  };
}
