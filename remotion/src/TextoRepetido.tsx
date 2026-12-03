/* ============================================================================
   CÓMO USAR ESTE COMPONENTE (instrucciones para tu asistente de IA:
   Claude, Codex, Gemini, Cursor, Antigravity o cualquier otro)
   ----------------------------------------------------------------------------
   - Componente de Remotion (React) para video vertical 1080×1920 a 30 fps.
     Si el proyecto no tiene Remotion, créalo (npx create-video@latest), copia este
     archivo en src/ y registra una <Composition>. Duración: textoRepetidoDuration.
   - Texto repetido: el logo aparece grande al centro y se encoge; detrás, una frase de
     dos líneas entra enorme (casi no se lee) y se aleja hasta formar un mosaico con la
     misma frase repetida de arriba abajo. El logo queda siempre al centro, encima.
   - Props: line1 y line2 (las dos líneas de la frase), color (color del texto),
     logo (SVG de una tinta, se pinta con logoColor sobre un cuadro logoBg),
     background (blanco), font (Manrope.woff2 en public/fonts/).
   - Para renderizar: npx remotion render src/index.ts <Id> out/video.mp4
   ========================================================================== */
// Texto repetido con zoom out (Remotion) · Miiles Estudio
import React, { useEffect, useState } from "react";
import { AbsoluteFill, Easing, continueRender, delayRender, interpolate, staticFile, useCurrentFrame } from "remotion";

export type TextoRepetidoProps = {
  line1?: string; line2?: string; color?: string; background?: string;
  logo?: string; logoColor?: string; logoBg?: string; font?: string;
};

export const textoRepetidoDuration = 135;

const EASE = Easing.bezier(0.16, 1, 0.3, 1);      // sale rápido y frena suave
const POP = Easing.bezier(0.34, 1.56, 0.64, 1);    // con un rebote leve
const ROWS = 12;                                   // renglones del mosaico (6 veces la frase)

export const TextoRepetido: React.FC<TextoRepetidoProps> = ({
  line1 = "Hecho", line2 = "por ti.", color = "#4059F1", background = "#FFFFFF",
  logo = "carrusel/miiles.svg", logoColor = "#FFFFFF", logoBg = "#4059F1", font = "fonts/Manrope.woff2",
}) => {
  const frame = useCurrentFrame();
  const [handle] = useState(() => delayRender("Cargando tipografía"));
  const isFile = /\.(woff2?|otf|ttf)$/.test(font);
  useEffect(() => {
    if (!isFile) { continueRender(handle); return; }
    new FontFace("TR-Font", `url(${staticFile(font)})`, { weight: "800" }).load()
      .then((f) => { document.fonts.add(f); continueRender(handle); }).catch(() => continueRender(handle));
  }, [font, handle, isFile]);

  // 1) El logo entra grande y se encoge a su tamaño final
  const logoIn = interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: POP });
  const logoShrink = interpolate(frame, [14, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE });
  const logoSize = 420 - 270 * logoShrink;            // 420 → 150 px
  // 2) La frase aparece detrás, enorme, y se aleja hasta el mosaico
  const textIn = interpolate(frame, [12, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const zoom = interpolate(frame, [12, 78], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE });
  const scale = 3.2 - 2.2 * zoom;                     // 3.2 → 1
  const drift = interpolate(frame, [78, textoRepetidoDuration], [0, -60], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }); // sigue vivo al final
  const fs = 330, lh = 0.86;

  return (
    <AbsoluteFill style={{ background, overflow: "hidden", fontFamily: `${isFile ? "TR-Font" : font}, Helvetica, Arial, sans-serif` }}>
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: textIn }}>
        <div style={{ transform: `translateY(${drift}px) scale(${scale})`, transformOrigin: "50% 50%", textAlign: "center", color, fontWeight: 800, fontSize: fs, lineHeight: lh, letterSpacing: "-0.045em", whiteSpace: "nowrap" }}>
          {Array.from({ length: ROWS + 2 }, (_, i) => (
            <div key={i}>{i % 2 === 0 ? line1 : line2}</div>
          ))}
        </div>
      </AbsoluteFill>
      {/* Logo al centro, siempre encima */}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: logoSize, height: logoSize, borderRadius: logoSize * 0.22, background: logoBg, transform: `scale(${logoIn})`, display: "grid", placeItems: "center" }}>
          <div style={{
            width: "52%", height: "52%", background: logoColor,
            WebkitMaskImage: `url(${staticFile(logo)})`, maskImage: `url(${staticFile(logo)})`,
            WebkitMaskSize: "contain", maskSize: "contain", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat",
            WebkitMaskPosition: "center", maskPosition: "center",
          }} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
