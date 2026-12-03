# VHS://MENU.EXE

Statický port dodaného VHS/Remix template pro GitHub Pages.

## Technologie

- Vite 8 + React 19 + TypeScript + [Pixelarticons](https://github.com/halfmage/pixelarticons)
- SCSS bez Tailwindu
- GitHub Actions → GitHub Pages
- Bez backendu, API rout, databáze a serverového runtime

## Požadavky

- Node.js 22.12+ (doporučeno Node 24)
- npm 10+

## Lokální spuštění

```bash
npm install
npm run dev
```

## Kontrola a produkční build

```bash
npm run typecheck
npm run build
npm run preview
```

Výstup statického webu vzniká ve složce `dist/`.

## Nasazení na GitHub Pages

1. Nahraj obsah projektu do GitHub repozitáře na větev `main`.
2. Otevři **Settings → Pages**.
3. V části **Build and deployment → Source** nastav **GitHub Actions**.
4. Push do `main` automaticky spustí workflow `.github/workflows/deploy.yml`. Nasazení lze spustit také ručně přes **Actions → Deploy to GitHub Pages → Run workflow**.

Vite automaticky detekuje `GITHUB_REPOSITORY` v GitHub Actions a pro projektové Pages nastaví cestu `/<název-repozitáře>/`. Uživatelské/organizační repozitáře končící na `.github.io` používají `/`.

Pro vlastní doménu nastav v kroku `Build` workflow proměnnou prostředí:

```yaml
env:
  VITE_BASE_PATH: /
```

## Ukládání nastavení

Původní template ukládal barvu displeje přes externí `actions` API. Implementace tohoto API nebyla v dodaném archivu a pro statický GitHub Pages web není potřeba. Výběr fosforu se nyní ukládá do `localStorage` prohlížeče, takže přetrvá po obnovení stránky na stejném zařízení a ve stejném prohlížeči. Při blokovaném úložišti aplikace dál funguje pouze v aktuální relaci.

## Ikony

Používá se knihovna [Pixelarticons](https://github.com/halfmage/pixelarticons), verze 2.4.2. React ikony jsou vykreslované jako SVG v rozměru 24×24 px a dědí aktuální barvu fosforu. Knihovna je distribuována pod MIT licencí.

## Animace terminálu

Text systémových hlášek a výstupu příkazů se vypisuje postupně znak po znaku v CRT typewriter stylu. Nadpis a hlavička menu používají vrstvený glitch inspirovaný nepravidelným posunem, krátkým výpadkem opacity a deformací textu. Efekt zachovává aktuální fosforovou barvu a respektuje systémové nastavení omezení pohybu.

## Příkazy terminálu

- `HELP`, `?`, `POMOC`
- `MENU`
- `1`–`5`, `VCR`, `FEATURE`, `CLOCK`, `CHANNEL`
- `SET COLOR GREEN`, `SET COLOR ORANGE`, `SET COLOR NEUTRAL`
- `CLEAR`, `CLS`
- `PLAY`, `STOP`, `EJECT`, `EXIT`

Šipky nahoru/dolů ovládají menu, pokud není aktivní příkazový řádek; v příkazovém řádku procházejí historii. `Enter` spustí příkaz nebo vybranou položku menu. `Esc` vrátí menu.


## Glitch archive

Příkaz `GLITCHES` otevře interaktivní archiv 24 grafických a obrazových poruch. Kategorie lze filtrovat podle 3D enginu, video signálu a displeje. Každá položka nabízí popis, pravděpodobný zdroj a CSS vizuální simulaci.

- `GLITCHES` nebo `GLITCH ARCHIVE` otevře katalog.
- `GLITCH 01` až `GLITCH 24` otevře konkrétní simulaci; lze použít i název nebo ID efektu.
- `RUN DEMO` a `STOP DEMO` spustí nebo pozastaví animaci.
- `MENU` nebo `ESC` vrátí hlavní nabídku.

Simulace pouze znázorňují vzhled popsaných jevů v prohlížeči. Nevyvolávají skutečné chyby GPU, fyziky, komprese ani poškození displeje.
