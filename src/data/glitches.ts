export type GlitchCategory = '3D / ENGINE' | 'VIDEO SIGNAL' | 'DISPLAY';
export type GlitchEntry = {
  id: string; code: string; title: string; category: GlitchCategory;
  summary: string; cause: string; signature: string;
};

export const GLITCHES: GlitchEntry[] = [
  { id: 'missing-textures', code: '01', title: 'Missing Textures', category: '3D / ENGINE', summary: 'Povrch se zobrazí jako jednolitá výrazná barva nebo černo-fialová šachovnice.', cause: 'Chybějící soubor textury, špatná cesta k assetu nebo neplatný materiál.', signature: 'UNBOUND TEXTURE' },
  { id: 'z-fighting', code: '02', title: 'Z-fighting', category: '3D / ENGINE', summary: 'Dva téměř totožné povrchy soupeří o stejnou hloubkovou pozici a rychle problikávají.', cause: 'Koplanární plochy, nedostatečná přesnost depth bufferu nebo nevhodný near/far clipping.', signature: 'DEPTH CONFLICT' },
  { id: 'texture-stretching', code: '03', title: 'Texture Stretching', category: '3D / ENGINE', summary: 'Textura se nepřirozeně natáhne přes velkou plochu kvůli chybě v mapování.', cause: 'Poškozené UV souřadnice, špatné unwrapování nebo chybná interpolace.', signature: 'UV COORDINATE FAULT' },
  { id: 'lod-glitch', code: '04', title: 'LOD Glitch', category: '3D / ENGINE', summary: 'Objekt zůstane rozmazaný v nízkém rozlišení i při pohledu zblízka.', cause: 'Chybné přepínání úrovní detailu, streaming assetů nebo výběr mipmap.', signature: 'LOD LOCKED' },
  { id: 'clipping', code: '05', title: 'Clipping', category: '3D / ENGINE', summary: 'Jeden model projde skrz jiný, například ruka skrz zeď nebo postava podlahou.', cause: 'Nesprávné kolizní meshe, vypnutá kolize nebo chyba fyzikálního řešení.', signature: 'COLLISION MISS' },
  { id: 'vertex-explosion', code: '06', title: 'Vertex Explosion', category: '3D / ENGINE', summary: 'Vrcholy modelu se vystřelí do stran a vytvoří změť ostrých trojúhelníků.', cause: 'Poškozené vertex buffery, chybné skinning váhy nebo vadná data geometrie.', signature: 'VERTEX BUFFER CORRUPT' },
  { id: 'ragdoll-glitch', code: '07', title: 'Ragdoll Glitch', category: '3D / ENGINE', summary: 'Fyzika bezvládného těla selže a končetiny se nepřirozeně kroutí či třesou.', cause: 'Nestabilní constrainty, extrémní síly nebo konfliktní kolizní kapsle.', signature: 'JOINT SOLVER ERROR' },
  { id: 't-pose', code: '08', title: 'T-pose / A-pose', category: '3D / ENGINE', summary: 'Postava ztratí animace a zamrzne ve výchozí pozici s rozpaženýma rukama.', cause: 'Nenačtený animační klip, chybějící skeleton mapping nebo neplatný rig.', signature: 'ANIMATION NOT FOUND' },
  { id: 'screen-tearing', code: '09', title: 'Screen Tearing', category: 'VIDEO SIGNAL', summary: 'Na obrazovce se současně zobrazí části dvou různých snímků s horizontálním zlomem.', cause: 'Nesynchronizované vykreslování a obnovovací frekvence displeje.', signature: 'FRAME SYNC LOST' },
  { id: 'hall-of-mirrors', code: '10', title: 'Hall of Mirrors', category: 'VIDEO SIGNAL', summary: 'Pohybující se objekty zanechávají v místech bez správného pozadí nekonečnou stopu kopií.', cause: 'Chybějící clear operace, chybný framebuffer nebo nevyplněné plochy.', signature: 'FRAMEBUFFER FEEDBACK' },
  { id: 'flickering', code: '11', title: 'Flickering', category: '3D / ENGINE', summary: 'Světla, stíny nebo objekty se v rychlém sledu objevují a mizí.', cause: 'Nestabilní viditelnost, konfliktní depth test, světelné limity nebo shader.', signature: 'UNSTABLE FRAME' },
  { id: 'ghosting', code: '12', title: 'Ghosting', category: 'VIDEO SIGNAL', summary: 'Za pohybujícím se objektem zůstává průhledná stopa nebo rozmazaný stín.', cause: 'Pomalá odezva pixelů, persistence obrazu nebo nevhodná temporal reprojekce.', signature: 'FRAME PERSISTENCE' },
  { id: 'shadow-acne', code: '13', title: 'Shadow Acne', category: '3D / ENGINE', summary: 'Stíny na površích vypadají pruhovaně, flekatě nebo jako digitální šum.', cause: 'Nedostatečný shadow bias a nepřesnost hloubkového porovnání.', signature: 'SHADOW BIAS LOW' },
  { id: 'peter-panning', code: '14', title: 'Peter Panning', category: '3D / ENGINE', summary: 'Stín je odtržený od objektu, který ho vrhá, takže objekt působí jako levitující.', cause: 'Příliš vysoký shadow bias posune stín mimo kontakt s geometrií.', signature: 'SHADOW DETACHED' },
  { id: 'light-bleed', code: '15', title: 'Light Bleed', category: '3D / ENGINE', summary: 'Světlo proniká skrz pevné stěny do prostoru, který má zůstat uzavřený.', cause: 'Chyby lightmap, nedostatečné geometrické těsnění nebo nepřesné GI.', signature: 'LIGHT LEAK' },
  { id: 'bloom-lens-flare', code: '16', title: 'Bloom / Lens Flare', category: '3D / ENGINE', summary: 'Světelné odlesky se rozrostou do přepálené záře a zakryjí obraz.', cause: 'Přehnané hodnoty HDR nebo příliš silný post-process efekt.', signature: 'POST FX OVERFLOW' },
  { id: 'gpu-artifacts', code: '17', title: 'GPU Artifacts', category: 'DISPLAY', summary: 'Obraz obsahuje barevné kostičky, náhodné čáry nebo digitální sněžení.', cause: 'Nestabilní GPU, přehřívání, vadná paměť nebo chyba ovladače.', signature: 'GPU OUTPUT CORRUPT' },
  { id: 'datamoshing', code: '18', title: 'Datamoshing', category: 'VIDEO SIGNAL', summary: 'Pohybová data z předchozí scény se přelijí do nové a deformují obraz.', cause: 'Poškozené kompresní reference nebo chybějící klíčové snímky ve videu.', signature: 'P-FRAME DRIFT' },
  { id: 'chromatic-aberration', code: '19', title: 'Chromatic Aberration', category: 'VIDEO SIGNAL', summary: 'Barevné kanály se od sebe posunou a vytvoří barevné lemy na hranách objektů.', cause: 'Optická vada čočky nebo příliš silný post-process filtr.', signature: 'RGB CHANNEL OFFSET' },
  { id: 'scanlines-noise', code: '20', title: 'Scanlines / Signal Noise', category: 'VIDEO SIGNAL', summary: 'Vodorovné pruhy, zrnění a vlnění obrazu připomínají poškozený analogový signál.', cause: 'Rušení přenosu, šum signálu nebo záměrná CRT emulace.', signature: 'ANALOG SIGNAL NOISE' },
  { id: 'banding', code: '21', title: 'Color Banding', category: 'VIDEO SIGNAL', summary: 'Plynulý barevný přechod se rozpadne na viditelné schodovité pruhy.', cause: 'Nízká barevná hloubka, kvantizace nebo nedostatečný dithering.', signature: 'GRADIENT QUANTIZED' },
  { id: 'pixelation', code: '22', title: 'Pixelation / Mosaic', category: 'VIDEO SIGNAL', summary: 'Obraz se rozpadne do velkých čtvercových bloků, často při výpadku datového toku.', cause: 'Nízké rozlišení, ztrátová komprese nebo chybějící obrazová data.', signature: 'RESOLUTION COLLAPSE' },
  { id: 'burn-in', code: '23', title: 'Burn-in', category: 'DISPLAY', summary: 'Duch statického prvku, například loga nebo lišty, zůstává viditelný i po změně obrazu.', cause: 'Nerovnoměrné opotřebení svítivých prvků displeje při dlouhodobém statickém obrazu.', signature: 'IMAGE RETENTION' },
  { id: 'dead-pixels', code: '24', title: 'Stuck / Dead Pixels', category: 'DISPLAY', summary: 'Jednotlivé body displeje trvale svítí jednou barvou nebo zůstávají černé.', cause: 'Vadný nebo zaseknutý subpixel či řídicí tranzistor panelu.', signature: 'PIXEL RESPONSE FAULT' },
];

function normalize(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9]+/g, ' ').trim();
}

export function resolveGlitch(value: string): GlitchEntry | undefined {
  const query = normalize(value);
  const numeric = /^\d+$/.test(query) ? query.padStart(2, '0') : query;
  return GLITCHES.find((entry) => entry.code === numeric || normalize(entry.id) === query || normalize(entry.title) === query);
}
