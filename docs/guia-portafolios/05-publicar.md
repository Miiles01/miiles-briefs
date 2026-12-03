# 05 · Publicar en wearemiiles.com

**Solo cuando Manuel lo pide.** Normalmente lo hace Claude, después de revisar.

wearemiiles.com lo sirve Hostinger desde la rama **`production`** de `github.com/Miiles01/miiles-briefs`, copiada tal cual, sin build. Lo que en `main` está en `public/<carpeta>/` va en `production` como `<carpeta>/`, en la raíz.

```bash
cd ~/Code/miiles-briefs
git add public/<nombre> && git commit -m "…" && git push origin main

git fetch origin production
W=$(mktemp -d)/prod && git worktree add -q $W origin/production
cp -R public/<nombre> $W/            # primera vez: la carpeta completa
# siguientes veces: copia solo los archivos que cambiaron
cd $W && git add <nombre> && git commit -m "…" && git push origin HEAD:production
cd ~/Code/miiles-briefs && git worktree remove $W
```

- Tarda menos de un minuto en verse. Comprueba con `curl -s https://wearemiiles.com/<nombre>/ | grep "<title>"`.
- Si cambias una imagen sin cambiar su nombre, agrégale `?v=2` (o el número que siga) donde se usa: la CDN la guarda en caché una semana.
- `wearemiiles.com/<nombre>` sin la diagonal final redirige solo a `/<nombre>/`.
- Ojo: una carpeta real tapa a cualquier usuario de Miiles con ese mismo nombre (las páginas de usuario usan la misma ruta).
- Nunca `git reset --hard`, nunca force push.
