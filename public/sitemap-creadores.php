<?php
// Sitemap de las páginas que publican los creadores con miiles.app (wearemiiles.com/<usuario>/).
// Se sirve en /sitemap-creadores.xml. Lee la lista de la función pública list_published_sites
// (solo rutas y fechas de páginas publicadas). Si todavía no existe, devuelve un sitemap vacío.
$api = 'https://iobgtqomewcnhayoyzhb.supabase.co/rest/v1/rpc/list_published_sites';
$key = 'sb_publishable_GOIIP_O0Vd9FyehkuJAEjQ_ERym4dV8'; // llave pública (la misma que usa miiles.app en el navegador)
header('Content-Type: application/xml; charset=utf-8');
header('Cache-Control: public, max-age=3600');
$ch = curl_init($api);
curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_POST => true, CURLOPT_POSTFIELDS => '{}', CURLOPT_TIMEOUT => 15,
  CURLOPT_HTTPHEADER => ['apikey: ' . $key, 'Authorization: Bearer ' . $key, 'Content-Type: application/json']]);
$res = curl_exec($ch);
$ok = curl_getinfo($ch, CURLINFO_RESPONSE_CODE) === 200;
curl_close($ch);
$filas = $ok ? json_decode($res, true) : [];
if (!is_array($filas)) $filas = [];
echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n" . '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";
foreach ($filas as $f) {
  $ruta = isset($f['path']) ? strtolower(trim($f['path'], '/')) : '';
  if (!preg_match('#^[a-z0-9][a-z0-9_-]{0,39}(/[a-z0-9][a-z0-9_-]{0,39})?0', $ruta)) continue;
  $fecha = isset($f['updated_at']) ? substr($f['updated_at'], 0, 10) : '';
  echo "  <url>\n    <loc>https://wearemiiles.com/" . $ruta . "/</loc>\n" . ($fecha ? "    <lastmod>" . $fecha . "</lastmod>\n" : '') . "  </url>\n";
}
echo "</urlset>\n";
