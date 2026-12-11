<?php
function miiles_registro($usuario, $agregar) {
  if (!preg_match('/^[a-z0-9][a-z0-9_-]{0,39}$/', $usuario)) return;
  $archivo = dirname(__DIR__) . '/miiles-paginas.json';
  $fp = @fopen($archivo, 'c+');
  if (!$fp) return;
  if (flock($fp, LOCK_EX)) {
    $datos = json_decode(stream_get_contents($fp) ?: '{}', true);
    if (!is_array($datos)) $datos = [];
    $hoy = gmdate('Y-m-d');
    $antes = isset($datos[$usuario]) ? $datos[$usuario] : null;
    if ($agregar) { if (!isset($datos[$usuario])) $datos[$usuario] = $hoy; } else unset($datos[$usuario]);   // fecha = primera vez que se vio publicada
    if ($antes !== (isset($datos[$usuario]) ? $datos[$usuario] : null)) {
      ksort($datos);
      ftruncate($fp, 0); rewind($fp);
      fwrite($fp, json_encode($datos, JSON_PRETTY_PRINT));
    }
    flock($fp, LOCK_UN);
  }
  fclose($fp);
}

header('Content-Type: text/plain; charset=utf-8');
$archivo = dirname(__DIR__) . '/miiles-paginas.json';
echo "carpeta escribible: " . (is_writable(dirname(__DIR__)) ? 'si' : 'no') . "\n";
miiles_registro('zz-prueba', true);
echo "despues de agregar: " . @file_get_contents($archivo) . "\n";
miiles_registro('zz-prueba', false);
echo "despues de quitar: " . @file_get_contents($archivo) . "\n";
