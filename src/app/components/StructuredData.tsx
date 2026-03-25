import { useEffect } from 'react';

interface StructuredDataProps {
  type: 'Organization' | 'LocalBusiness' | 'WebSite' | 'Article' | 'Service' | 'BreadcrumbList';
  data: any;
}

export function StructuredData({ type, data }: StructuredDataProps) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': type,
    ...data,
  };

  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(structuredData);
    script.id = `structured-data-${type.toLowerCase()}`;
    
    // Remove existing script with same id if exists
    const existingScript = document.getElementById(script.id);
    if (existingScript) {
      existingScript.remove();
    }
    
    document.head.appendChild(script);

    return () => {
      // Cleanup on unmount
      const scriptToRemove = document.getElementById(script.id);
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [type, JSON.stringify(structuredData)]);

  return null;
}

// Organization Schema
export function OrganizationSchema() {
  const organizationData = {
    name: 'SOFCore Systems',
    alternateName: 'SOFCore',
    url: 'https://sofcoresystems.com',
    logo: 'https://sofcoresystems.com/images/logo.png',
    description: 'Professional software development company providing web, mobile, and ecommerce solutions',
    foundingDate: '2015',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'EG',
      addressRegion: 'Cairo',
      addressLocality: 'Cairo',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+20-123-456-7890',
      contactType: 'Customer Service',
      availableLanguage: ['English', 'Arabic'],
      email: 'info@sofcoresystems.com',
    },
    sameAs: [
      'https://facebook.com/sofcoresystems',
      'https://twitter.com/sofcoresystems',
      'https://linkedin.com/company/sofcoresystems',
      'https://instagram.com/sofcoresystems',
    ],
    areaServed: {
      '@type': 'GeoCircle',
      geoMidpoint: {
        '@type': 'GeoCoordinates',
        latitude: '30.0444',
        longitude: '31.2357',
      },
      geoRadius: '10000',
    },
  };

  return <StructuredData type="Organization" data={organizationData} />;
}

// LocalBusiness Schema
export function LocalBusinessSchema() {
  const businessData = {
    '@type': 'LocalBusiness',
    name: 'SOFCore Systems',
    image: 'https://sofcoresystems.com/images/logo.png',
    '@id': 'https://sofcoresystems.com',
    url: 'https://sofcoresystems.com',
    telephone: '+20-123-456-7890',
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Your Street Address',
      addressLocality: 'Cairo',
      addressRegion: 'Cairo',
      postalCode: '11511',
      addressCountry: 'EG',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 30.0444,
      longitude: 31.2357,
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
  };

  return <StructuredData type="LocalBusiness" data={businessData} />;
}

// WebSite Schema with Search
export function WebSiteSchema() {
  const websiteData = {
    url: 'https://sofcoresystems.com',
    name: 'SOFCore Systems',
    description: 'Professional software development solutions',
    publisher: {
      '@type': 'Organization',
      name: 'SOFCore Systems',
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://sofcoresystems.com/search?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  };

  return <StructuredData type="WebSite" data={websiteData} />;
}

// Service Schema
export function ServiceSchema({ service }: { service: any }) {
  const serviceData = {
    serviceType: service.name,
    provider: {
      '@type': 'Organization',
      name: 'SOFCore Systems',
      url: 'https://sofcoresystems.com',
    },
    areaServed: {
      '@type': 'Country',
      name: 'Worldwide',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: service.name,
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: service.name,
            description: service.description,
          },
        },
      ],
    },
  };

  return <StructuredData type="Service" data={serviceData} />;
}

// Article Schema (for Blog Posts)
export function ArticleSchema({ article }: { article: any }) {
  const articleData = {
    headline: article.title,
    description: article.excerpt || article.description,
    image: article.image || 'https://sofcoresystems.com/og-image.jpg',
    datePublished: article.publishedAt || article.created_at,
    dateModified: article.updatedAt || article.updated_at,
    author: {
      '@type': 'Person',
      name: article.author || 'SOFCore Systems Team',
      url: 'https://sofcoresystems.com/about',
    },
    publisher: {
      '@type': 'Organization',
      name: 'SOFCore Systems',
      logo: {
        '@type': 'ImageObject',
        url: 'https://sofcoresystems.com/images/logo.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://sofcoresystems.com/blog/${article.slug}`,
    },
  };

  return <StructuredData type="Article" data={articleData} />;
}

// Breadcrumb Schema
export function BreadcrumbSchema({ items }: { items: Array<{ name: string; url: string }> }) {
  const breadcrumbData = {
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `https://sofcoresystems.com${item.url}`,
    })),
  };

  return <StructuredData type="BreadcrumbList" data={breadcrumbData} />;
}