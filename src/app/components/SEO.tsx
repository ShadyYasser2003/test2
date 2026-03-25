import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../context/LanguageContext';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article';
  article?: {
    publishedTime?: string;
    modifiedTime?: string;
    author?: string;
    tags?: string[];
  };
  noindex?: boolean;
}

export function SEO({
  title,
  description,
  keywords,
  image,
  url,
  type = 'website',
  article,
  noindex = false,
}: SEOProps) {
  const { language } = useLanguage();

  // Default SEO values
  const defaultTitle = language === 'ar' 
    ? 'SOFCore Systems - حلول برمجية احترافية'
    : 'SOFCore Systems - Professional Software Solutions';
  
  const defaultDescription = language === 'ar'
    ? 'شركة SOFCore Systems تقدم خدمات تطوير المواقع والتطبيقات والتجارة الإلكترونية للشركات في جميع أنحاء العالم. حلول تقنية متطورة وموثوقة.'
    : 'SOFCore Systems provides professional website, e-commerce, and mobile app development services for businesses worldwide. Advanced and reliable technology solutions.';
  
  const defaultKeywords = language === 'ar'
    ? 'تطوير مواقع, تطوير تطبيقات, تجارة إلكترونية, شركة برمجة, SOFCore, حلول برمجية, تصميم مواقع, تطبيقات الجوال'
    : 'web development, mobile app development, ecommerce solutions, software company, SOFCore, software solutions, website design, mobile applications';
  
  const defaultImage = 'https://sofcoresystems.com/og-image.jpg';
  const siteUrl = 'https://sofcoresystems.com';
  
  const fullTitle = title ? `${title} | SOFCore Systems` : defaultTitle;
  const fullDescription = description || defaultDescription;
  const fullKeywords = keywords || defaultKeywords;
  const fullImage = image || defaultImage;
  const fullUrl = url ? `${siteUrl}${url}` : siteUrl;
  const canonicalUrl = fullUrl;

  // Prepare article tags as string for keywords
  const articleTags = article?.tags?.join(', ') || '';

  return (
    <Helmet
      htmlAttributes={{
        lang: language,
        dir: language === 'ar' ? 'rtl' : 'ltr',
      }}
    >
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={fullDescription} />
      <meta name="keywords" content={fullKeywords + (articleTags ? `, ${articleTags}` : '')} />
      
      {/* Robots */}
      {noindex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow" />
      )}
      
      {/* Canonical URL */}
      <link rel="canonical" href={canonicalUrl} />
      
      {/* Alternate Language Links (hreflang) */}
      <link rel="alternate" hrefLang="ar" href={`${siteUrl}${url || ''}`} />
      <link rel="alternate" hrefLang="en" href={`${siteUrl}${url || ''}`} />
      <link rel="alternate" hrefLang="x-default" href={`${siteUrl}${url || ''}`} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={fullDescription} />
      <meta property="og:image" content={fullImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:locale" content={language === 'ar' ? 'ar_AR' : 'en_US'} />
      <meta property="og:site_name" content="SOFCore Systems" />
      
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={fullUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={fullDescription} />
      <meta name="twitter:image" content={fullImage} />
      
      {/* Article specific meta tags */}
      {type === 'article' && article?.publishedTime && (
        <meta property="article:published_time" content={article.publishedTime} />
      )}
      {type === 'article' && article?.modifiedTime && (
        <meta property="article:modified_time" content={article.modifiedTime} />
      )}
      {type === 'article' && article?.author && (
        <meta property="article:author" content={article.author} />
      )}
      {type === 'article' && articleTags && (
        <meta property="article:tag" content={articleTags} />
      )}
      
      {/* Additional SEO Tags */}
      <meta name="author" content="SOFCore Systems" />
      <meta name="copyright" content="SOFCore Systems" />
      <meta name="language" content={language === 'ar' ? 'Arabic' : 'English'} />
      <meta httpEquiv="content-language" content={language} />
      
      {/* Geo Tags */}
      <meta name="geo.region" content="EG" />
      <meta name="geo.placename" content="Egypt" />
      
      {/* Mobile App Capable */}
      <meta name="mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      <meta name="apple-mobile-web-app-title" content="SOFCore Systems" />
      
      {/* Theme Color */}
      <meta name="theme-color" content="#2563EB" />
      <meta name="msapplication-TileColor" content="#2563EB" />
      
      {/* Verification Tags - Add your verification codes here */}
      {/* <meta name="google-site-verification" content="your-google-verification-code" /> */}
      {/* <meta name="msvalidate.01" content="your-bing-verification-code" /> */}
    </Helmet>
  );
}