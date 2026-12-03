/* ============================================================================
   CÓMO USAR ESTE COMPONENTE (instrucciones para tu asistente de IA:
   Claude, Codex, Gemini, Cursor, Antigravity o cualquier otro)
   ----------------------------------------------------------------------------
   - Componente de Remotion (React) para video vertical 1080×1920 a 30 fps.
     Si el proyecto no tiene Remotion, créalo (npx create-video@latest), copia este
     archivo en src/ y registra una <Composition>. Duración: fraseSobreImagenDuration.
   - Frase sobre imagen: una foto a pantalla completa con un zoom lento; arriba entra
     una palabra y abajo otra (cada una sube desde una máscara), y el logo aparece
     al centro. Las palabras quedan dentro de la zona segura de Reels y TikTok
     (nunca arriba de y≈300 ni abajo de y≈1450).
   - Props: image (foto de fondo), top y bottom (las dos palabras), color (blanco),
     logo (SVG de una tinta) con logoColor y logoBg, font (Manrope.woff2 en
     public/fonts/). Un degradado suave arriba y abajo ayuda a que se lean (sin sombras).
   - Para renderizar: npx remotion render src/index.ts <Id> out/video.mp4
   ========================================================================== */
// Frase sobre imagen (Remotion) · Miiles Estudio
import React, { useEffect, useState } from "react";
import { AbsoluteFill, Easing, Img, continueRender, delayRender, interpolate, staticFile, useCurrentFrame } from "remotion";

export type FraseSobreImagenProps = {
  image?: string; top?: string; bottom?: string; color?: string;
  logo?: string; logoColor?: string; logoBg?: string; font?: string;
};

export const fraseSobreImagenDuration = 120;

const EASE = Easing.bezier(0.16, 1, 0.3, 1);
const POP = Easing.bezier(0.34, 1.56, 0.64, 1);
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const FraseSobreImagen: React.FC<FraseSobreImagenProps> = ({
  image = "fotos/sobre-mi.jpg", top = "Vista.", bottom = "Valorada.", color = "#FFFFFF",
  logo = "carrusel/miiles.svg", logoColor = "#FFFFFF", logoBg = "#4059F1", font = "fonts/Manrope.woff2",
}) => {
  const frame = useCurrentFrame();
  const [handle] = useState(() => delayRender("Cargando tipografía"));
  const isFile = /\.(woff2?|otf|ttf)$/.test(font);
  useEffect(() => {
    if (!isFile) { continueRender(handle); return; }
    new FontFace("FI-Font", `url(${staticFile(font)})`, { weight: "800" }).load()
      .then((f) => { document.fonts.add(f); continueRender(handle); }).catch(() => continueRender(handle));
  }, [font, handle, isFile]);

  const zoom = interpolate(frame, [0, fraseSobreImagenDuration], [1.14, 1], { ...cl, easing: Easing.out(Easing.quad) });
  const topIn = interpolate(frame, [6, 30], [0, 1], { ...cl, easing: EASE });
  const botIn = interpolate(frame, [16, 40], [0, 1], { ...cl, easing: EASE });
  const logoIn = interpolate(frame, [26, 38], [0, 1], { ...cl, easing: POP });

  // Palabra que sube desde una máscara (sin desvanecerse)
  const word = (t: string, p: number, style: React.CSSProperties) => (
    <div style={{ position: "absolute", left: 72, right: 72, overflow: "hidden", ...style }}>
      <div style={{ transform: `translateY(${(1 - p) * 110}%)`, color, fontWeight: 800, fontSize: 168, lineHeight: 1.04, letterSpacing: "-0.045em", whiteSpace: "nowrap" }}>{t}</div>
    </div>
  );

  return (
    <AbsoluteFill style={{ background: "#FFFFFF", overflow: "hidden", fontFamily: `${isFile ? "FI-Font" : font}, Helvetica, Arial, sans-serif` }}>
      <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
        <Img src={staticFile(image)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </AbsoluteFill>
      {/* Degradado suave para que el texto se lea (no es sombra) */}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.28) 0%, rgba(0,0,0,0) 28%, rgba(0,0,0,0) 62%, rgba(0,0,0,.32) 100%)" }} />
      {word(top, topIn, { top: 300 })}
      {word(bottom, botIn, { top: 1450 - 175 })}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 130, height: 130, borderRadius: 29, background: logoBg, display: "grid", placeItems: "center", transform: `scale(${logoIn})` }}>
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
