<?php
// Sitemap de las páginas que publican los creadores (wearemiiles.com/<usuario>/).
// Lo arma miiles-site.php: cada vez que entrega una portada publicada y sin texto de ejemplo la
// anota en ../miiles-paginas.json (fuera de public_html); si la página deja de existir, la quita.
header('Content-Type: application/xml; charset=utf-8');
header('Cache-Control: public, max-age=3600');
$archivo = dirname(__DIR__) . '/miiles-paginas.json';
$datos = is_readable($archivo) ? json_decode((string) file_get_contents($archivo), true) : [];
if (!is_array($datos)) $datos = [];
echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n" . '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";
foreach ($datos as $usuario => $fecha) {
  if (!preg_match('/^[a-z0-9][a-z0-9_-]{0,39}$/', $usuario)) continue;
  $f = preg_match('/^\d{4}-\d{2}-\d{2}$/', (string) $fecha) ? "    <lastmod>$fecha</lastmod>\n" : '';
  echo "  <url>\n    <loc>https://wearemiiles.com/$usuario/</loc>\n$f  </url>\n";
}
echo "</urlset>\n";
