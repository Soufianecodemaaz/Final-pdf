import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import rateLimit from 'express-rate-limit';

const app = express();
const PORT = 3000;
const HOST = '0.0.0.0';

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Rate limiter for PDF processing API routes to protect server resources
const pdfApiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 60, // Limit each IP to 60 PDF processing requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: 'error',
    message: 'Too many PDF conversion requests from this IP address. Please try again after 15 minutes.',
  },
});

app.use('/api/pdf/', pdfApiLimiter);

// App Tools Slugs
const TOOL_SLUGS = [
  'convert-pdf-to-word',
  'convert-word-to-pdf',
  'merge-pdf',
  'split-pdf',
  'compress-pdf',
  'pdf-to-jpg',
  'jpg-to-pdf',
  'rotate-pdf',
  'unlock-pdf',
  'protect-pdf',
];

const LOCALES = ['lv', 'lt', 'et', 'en'];

// Dynamic sitemap.xml handler
app.get('/sitemap.xml', (req: Request, res: Response) => {
  const host = process.env.APP_URL || `http://${req.headers.host || 'localhost:3000'}`;
  const now = new Date().toISOString();

  let urlsXml = '';

  // Homepages for each locale
  LOCALES.forEach((lang) => {
    urlsXml += `
  <url>
    <loc>${host}/${lang}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
    ${LOCALES.map((alt) => `<xhtml:link rel="alternate" hreflang="${alt}" href="${host}/${alt}"/>`).join('\n    ')}
    <xhtml:link rel="alternate" hreflang="x-default" href="${host}/en"/>
  </url>`;
  });

  // Tool pages for each locale
  TOOL_SLUGS.forEach((slug) => {
    LOCALES.forEach((lang) => {
      urlsXml += `
  <url>
    <loc>${host}/${lang}/${slug}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
    ${LOCALES.map((alt) => `<xhtml:link rel="alternate" hreflang="${alt}" href="${host}/${alt}/${slug}"/>`).join('\n    ')}
    <xhtml:link rel="alternate" hreflang="x-default" href="${host}/en/${slug}"/>
  </url>`;
    });
  });

  // Pricing & Blog pages
  ['pricing', 'blog', 'privacy-policy', 'terms'].forEach((page) => {
    LOCALES.forEach((lang) => {
      urlsXml += `
  <url>
    <loc>${host}/${lang}/${page}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
    ${LOCALES.map((alt) => `<xhtml:link rel="alternate" hreflang="${alt}" href="${host}/${alt}/${page}"/>`).join('\n    ')}
  </url>`;
    });
  });

  const xmlContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urlsXml}
</urlset>`;

  res.setHeader('Content-Type', 'text/xml');
  res.status(200).send(xmlContent);
});

// Dynamic robots.txt handler
app.get('/robots.txt', (req: Request, res: Response) => {
  const host = process.env.APP_URL || `http://${req.headers.host || 'localhost:3000'}`;
  const robotsText = `User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${host}/sitemap.xml
`;
  res.setHeader('Content-Type', 'text/plain');
  res.status(200).send(robotsText);
});

// API health endpoint
app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', service: 'BalticPDF Engine', version: '1.0.0' });
});

// Global API error handler (never leaks server paths or internal stack traces)
app.use('/api', (err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('API Error:', err.message || err);
  res.status(err.status || 500).json({
    status: 'error',
    message: err.message || 'An internal server error occurred during PDF processing.',
  });
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`BalticPDF Server running on http://${HOST}:${PORT}`);
  });
}

startServer();
