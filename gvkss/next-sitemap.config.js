/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://www.gvkss.com',
  generateRobotsTxt: false, // We'll handle robots.txt manually
  outDir: 'dist',
  generateIndexSitemap: false,
  exclude: ['/404'],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
      },
    ],
    additionalSitemaps: [
      'https://www.gvkss.com/sitemap.xml',
    ],
  },
} 