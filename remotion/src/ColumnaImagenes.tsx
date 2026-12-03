/* ============================================================================
   CÓMO USAR ESTE COMPONENTE (instrucciones para tu asistente de IA:
   Claude, Codex, Gemini, Cursor, Antigravity o cualquier otro)
   ----------------------------------------------------------------------------
   - Componente de Remotion (React) para video vertical 1080×1920 a 30 fps.
     Si el proyecto no tiene Remotion, créalo (npx create-video@latest), copia este
     archivo en src/ y registra una <Composition>. Duración: columnaImagenesDuration.
   - Columna de imágenes: en el centro aparecen miniaturas que crecen y se abren hacia
     arriba y hacia abajo hasta formar una columna de 6 fotos (anchas en los extremos,
     angostas cerca del centro). En el renglón del medio va el logo y dos palabras que
     salen de detrás de él. Al final una cortina barre la columna de derecha a izquierda
     y deja una foto a pantalla completa.
   - Props: images (6 rutas: 3 de arriba de afuera hacia el centro y 3 de abajo del
     centro hacia afuera), final (foto que queda a pantalla completa), left y right
     (las dos palabras), color, logo (SVG de una tinta) con logoColor y logoBg,
     background (blanco), font (Manrope.woff2 en public/fonts/).
   - Para renderizar: npx remotion render src/index.ts <Id> out/video.mp4
   ========================================================================== */
// Columna de imágenes que se abre (Remotion) · Miiles Estudio
import React, { useEffect, useState } from "react";
import { AbsoluteFill, Easing, Img, continueRender, delayRender, interpolate, staticFile, useCurrentFrame } from "remotion";

export type ColumnaImagenesProps = {
  images?: string[]; final?: string; left?: string; right?: string; color?: string;
  background?: string; logo?: string; logoColor?: string; logoBg?: string; font?: string;
};

export const columnaImagenesDuration = 165;

const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const INOUT = Easing.bezier(0.76, 0, 0.24, 1);
const POP = Easing.bezier(0.34, 1.56, 0.64, 1);
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Tamaños finales de las tiras: de afuera hacia el centro (arriba), espejo abajo
const STRIPS = [
  { w: 1000, h: 330 },
  { w: 680, h: 250 },
  { w: 430, h: 205 },
];
const MID = 170; // alto del renglón del logo

export const ColumnaImagenes: React.FC<ColumnaImagenesProps> = ({
  images = ["fotos/sentada.jpg", "fotos/foto-2.jpg", "fotos/intro-3.jpg", "fotos/foto-1.jpg", "fotos/podcast.jpg", "fotos/foto-4.jpg"],
  final = "fotos/foto-4.jpg", left = "Crea", right = "libre", color = "#4059F1", background = "#FFFFFF",
  logo = "carrusel/miiles.svg", logoColor = "#FFFFFF", logoBg = "#4059F1", font = "fonts/Manrope.woff2",
}) => {
  const frame = useCurrentFrame();
  const [handle] = useState(() => delayRender("Cargando tipografía"));
  const isFile = /\.(woff2?|otf|ttf)$/.test(font);
  useEffect(() => {
    if (!isFile) { continueRender(handle); return; }
    new FontFace("CI-Font", `url(${staticFile(font)})`, { weight: "800" }).load()
      .then((f) => { document.fonts.add(f); continueRender(handle); }).catch(() => continueRender(handle));
  }, [font, handle, isFile]);

  // Posiciones finales (centro vertical de cada tira) a partir del renglón del medio
  const cy = 960;
  const slots: { y: number; w: number; h: number; level: number }[] = [];
  let up = cy - MID / 2, down = cy + MID / 2;
  const above: typeof slots = [], below: typeof slots = [];
  for (let k = STRIPS.length - 1; k >= 0; k--) {      // del centro hacia afuera
    const s = STRIPS[k];
    above.unshift({ y: up - s.h / 2, w: s.w, h: s.h, level: k });
    below.push({ y: down + s.h / 2, w: s.w, h: s.h, level: k });
    up -= s.h - 8; down += s.h - 8;                    // se enciman un poquito
  }
  slots.push(...above, ...below);

  // Cortina final: barre de derecha a izquierda y descubre la foto completa
  const wipe = interpolate(frame, [112, 138], [0, 100], { ...cl, easing: INOUT });
  const finalZoom = interpolate(frame, [112, columnaImagenesDuration], [1.18, 1], { ...cl, easing: EASE });
  const logoIn = interpolate(frame, [22, 34], [0, 1], { ...cl, easing: POP });
  const words = interpolate(frame, [30, 52], [0, 1], { ...cl, easing: EASE });
  const breathe = interpolate(frame, [40, 112], [1, 1.035], cl);  // la columna respira mientras se lee

  const chip = (size: number) => (
    <div style={{ width: size, height: size, borderRadius: size * 0.22, background: logoBg, display: "grid", placeItems: "center" }}>
      <div style={{
        width: "52%", height: "52%", background: logoColor,
        WebkitMaskImage: `url(${staticFile(logo)})`, maskImage: `url(${staticFile(logo)})`,
        WebkitMaskSize: "contain", maskSize: "contain", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat",
        WebkitMaskPosition: "center", maskPosition: "center",
      }} />
    </div>
  );

  return (
    <AbsoluteFill style={{ background, overflow: "hidden", fontFamily: `${isFile ? "CI-Font" : font}, Helvetica, Arial, sans-serif` }}>
      {/* Foto final, detrás de todo */}
      <AbsoluteFill style={{ transform: `scale(${finalZoom})` }}>
        <Img src={staticFile(final)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: interpolate(frame, [130, 140], [0, 1], cl) }}>
        {chip(130)}
      </AbsoluteFill>

      {/* Columna, recortada por la cortina */}
      <AbsoluteFill style={{ background, clipPath: `inset(0 ${wipe}% 0 0)` }}>
        <AbsoluteFill style={{ transform: `scale(${breathe})` }}>
          {slots.map((s, i) => {
            // Las de afuera salen primero; las del centro, un poco después
            const delay = (STRIPS.length - 1 - s.level) * 5;
            const p = interpolate(frame, [4 + delay, 34 + delay], [0, 1], { ...cl, easing: EASE });
            const grow = interpolate(frame, [4 + delay, 40 + delay], [0, 1], { ...cl, easing: EASE });
            const y = cy + (s.y - cy) * (0.18 + 0.82 * p);   // empiezan juntas en el centro
            const w = 70 + (s.w - 70) * grow, h = 46 + (s.h - 46) * grow;
            return (
              <div key={i} style={{ position: "absolute", left: 540 - w / 2, top: y - h / 2, width: w, height: h, overflow: "hidden", opacity: p > 0 ? 1 : 0 }}>
                <Img src={staticFile(images[i % images.length])} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            );
          })}
          {/* Renglón del medio: palabra · logo · palabra */}
          <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
            <div style={{ position: "relative", width: 1080, height: MID, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {[{ t: left, dir: -1 }, { t: right, dir: 1 }].map(({ t, dir }) => (
                <div key={dir} style={{
                  position: "absolute", left: "50%", top: "50%", color, fontWeight: 800, fontSize: 76, letterSpacing: "-0.04em",
                  transform: `translate(calc(-50% + ${dir * 245 * words}px), -50%)`, opacity: words > 0 ? 1 : 0,
                }}>{t}</div>
              ))}
              <div style={{ position: "relative", transform: `scale(${logoIn})` }}>{chip(150)}</div>
            </div>
          </AbsoluteFill>
        </AbsoluteFill>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
