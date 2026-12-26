import fs from 'fs';
import path from 'path';
import { getAllRoutes } from '../src/config/routes';
import { getAllLocationSlugs } from '../src/data/locations';

const DOMAIN = 'https://www.omarseo.digital';

function generateSitemap() {
  const locationSlugs = getAllLocationSlugs();
  const routes = getAllRoutes(locationSlugs);


  const LASTMOD: Record<string, string> = {
    '/': '2026-12-07',
    '/blog': '2026-12-25',
    '/blog/seo-no-brasil-2026-google-ias': '2026-12-07',
    '/blog/como-escolher-consultor-seo-brasil': '2026-12-07',
    '/blog/seo-para-ecommerce-brasil': '2026-12-07',
    '/blog/google-perfil-empresa-redes-franquias': '2026-12-07',
    '/blog/seo-para-clinicas-saude-brasil': '2026-12-09',
    '/blog/link-building-autoridade-brasil': '2026-12-09',
    '/blog/seo-para-advogados-brasil': '2026-12-11',
    '/blog/seo-para-restaurantes-brasil': '2026-12-11',
    '/blog/seo-para-imobiliarias-brasil': '2026-12-13',
    '/blog/auditoria-seo-tecnico-brasil': '2026-12-13',
    '/blog/seo-para-dentistas-brasil': '2026-12-14',
    '/blog/seo-local-prestadores-servico-brasil': '2026-12-14',
    '/blog/seo-para-contadores-brasil': '2026-12-16',
    '/blog/seo-para-pet-shops-veterinarias-brasil': '2026-12-16',
    '/blog/seo-para-academias-fitness-brasil': '2026-12-18',
    '/blog/seo-para-hoteis-pousadas-turismo-brasil': '2026-12-18',
    '/blog/seo-para-arquitetos-brasil': '2026-12-20',
    '/blog/seo-para-saloes-de-beleza-barbearias-brasil': '2026-12-20',
    '/blog/seo-para-escolas-cursos-brasil': '2026-12-21',
    '/blog/seo-para-oficinas-mecanicas-brasil': '2026-12-21',
    '/blog/seo-para-construtoras-incorporadoras-brasil': '2026-12-23',
    '/blog/seo-para-lojas-varejo-brasil': '2026-12-23',
    '/blog/seo-para-farmacias-drogarias-brasil': '2026-12-25',
    '/blog/seo-para-assistencia-tecnica-celulares-brasil': '2026-12-25',
  };

  const xmlEntries = routes
    .map((r) => {
      const url = r.path === '/' ? `${DOMAIN}/` : `${DOMAIN}${r.path}`;
      const lastmod = LASTMOD[r.path]
        ? `\n    <lastmod>${LASTMOD[r.path]}</lastmod>`
        : '';
      return `  <url>
    <loc>${url}</loc>${lastmod}
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority.toFixed(1)}</priority>
  </url>`;
    })
    .join('\n');

  const xmlContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemap.org/schemas/sitemap/0.9">
${xmlEntries}
</urlset>`;

  const publicDir = path.resolve(process.cwd(), 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  const sitemapPath = path.join(publicDir, 'sitemap.xml');
  fs.writeFileSync(sitemapPath, xmlContent, 'utf-8');
  console.log(`[Sitemap] Generated ${routes.length} URLs at ${sitemapPath}`);

  const distDir = path.resolve(process.cwd(), 'dist');
  if (fs.existsSync(distDir)) {
    fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xmlContent, 'utf-8');
    console.log(`[Sitemap] Copied sitemap.xml to dist/`);
  }
}

generateSitemap();
