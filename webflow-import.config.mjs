// Webflow import settings for chargeweb3.com. See scripts/webflow-import/index.mjs.
export default {
  // Webflow serves the site on both chargeweb3.com and www; the sitemap and
  // the links use the bare domain.
  origin: 'https://chargeweb3.com',

  pages: ['/', '/pricing', '/payment-links', '/invoices', '/api-and-integrations', '/blog', '/404'],
  notFound: '/404',

  // CMS collections. Blog post pages are found through the links on /blog.
  collections: [
    {
      name: 'blog-posts',
      path: '/post',
      // Inferred field name → name used in src/content/blog-posts/*.json.
      fields: {
        ogTitle: 'title',
        description: 'summary',
        ogImage: 'mainImage',
        imgSrcset: 'mainImageSrcset',
        pText: 'cardSummary',
      },
    },
    // The FAQs on the home page; they have no pages of their own.
    { name: 'faqs', path: '/faqs', template: false, fields: { pText: 'question', body: 'answer' } },
  ],
  // A list whose items link nowhere is matched to its collection by class.
  listCollections: { faqs_list: 'faqs' },

  // The custom code the pages load from the old asset deployment is now built
  // into this site (bin/build.js writes it to public/). The pages load the
  // deployment's root URL, which served index.js.
  prefixes: {
    'https://charge-webflow.chargeweb3.com/': '/',
    'https://charge-webflow.chargeweb3.com': '/index.js',
  },
};
