# Changelog

## v1.8.0

- Neu: `data-logo-style="draw"` – Logo-Animation 1:1 wie Lovable-Vorlage (Converge + Line-Draw + Fill, Stern-In, 900-s-Rotation), ohne Interaktion
- `?logo=draw` / `?logo=bloom` in der URL zum Vergleichen beider Varianten

## v1.7.0

- Neu: `data-hover-link` – Unterstreichung zieht sich bei Hover nach rechts zurück, Text wird grün (wie Lovable-Entwurf)

## v1.6.3

- Sprachwechsel animiert wieder die ganze Inhaltsgruppe (Headline, Subline, Copy-Button); nur der Toggle selbst bleibt immer stehen

## v1.6.2

- Sprachwechsel animiert nur noch sprachabhängige Blöcke (`data-lang`); Copy-Button und andere gemeinsame Elemente bleiben stehen

## v1.6.1

- Fix: Nach mehreren Sprachwechseln lief keine Animation mehr – der 4-s-Fallback aus dem Head-Snippet hat das Verstecken abgeschaltet. Läuft das Script, gilt der Fallback jetzt nicht mehr (`ec-ready`)
- Fix: Alte is-done-Timer können eine neue Animation nicht mehr vorzeitig beenden

## v1.6.0

- Sprachwechsel mit Animation: Headline, Subline und Button blenden aus (180 ms) und kommen mit dem Load-Reveal wieder (Bounce, gestaffelt, Logo-o dreht neu ein); Nav, Footer, Logo bleiben stehen
- Schnelles Doppelklicken: nur der letzte Wechsel zählt

## v1.5.1

- OSMO Toggle Switch: Startzustand + Pill-Position folgen der Sprache, Wechsel per Pfeiltaste schaltet die Sprache mit

## v1.5.0

- Sprachumschalter DE / EN: `data-lang` (Blöcke), `data-en` / `data-de` (Texte), `data-lang-option` / `data-lang-toggle` (Umschalter), Wahl wird gespeichert, `?lang=` in der URL, Crawler sehen Deutsch
- Head-Snippet erweitert (Sprache vor dem ersten Paint) – bitte in Webflow aktualisieren
- Staffelung zählt nur sichtbare Elemente (keine Lücken durch die ausgeblendete Sprache)

## v1.4.0

- Loop ohne Neustart: Blätter-Welle läuft durchgehend (jedes Blatt atmet über 7 s, 1,75 s versetzt) statt Welle + 1 s Pause
- Hover nur noch auf dem Stern (vorher ganze Logofläche → bei großem Logo löste jede Mausbewegung eine Drehung aus)
- Magnet-Reichweite am Stern gemessen statt am ganzen Logo
- Leere Ecken des Logo-Quadrats sind klick-durchlässig

## v1.3.1

- Copy Email: Hover/Focus in `#42590e` (Mitte zwischen Default und Active), anpassbar über `--copy-hover`

## v1.3.0

- Stern im Loop dreht jetzt gleichmäßig ohne Stopp an der Nahtstelle (vorher Ease-In-Out je Runde → wirkte wie ein Reset); sanfter Anlauf nach dem Bloom
- Copy Email: Copied-Zustand in `#628508` (überschreibt Baseline-Blau), anpassbar über `--copy-active`

## v1.2.0

- Neu: `data-load-ui` für Nav und Footer – ruhiges Einblenden ohne Bounce, Richtung automatisch (oben/unten), Footer nach dem Text
- Head-Snippet erweitert um `[data-load-ui]` (bitte in Webflow aktualisieren)
- Fix: Ausgangszustand wird ohne Transition gesetzt, damit der volle Einblend-Weg sichtbar ist

## v1.1.1

- Fix: Logo wurde beschnitten (Webflow-Normalize `svg:not(:root){overflow:hidden}`), jetzt `overflow: visible` mit Vorrang

## v1.1.0

- Interaktiver Stern: Magnet zum Cursor, Hover = Vierteldrehung mit Feder + Blätter gehen auf, Klick/Tap = ganze Runde + Blätter ploppen
- Eigene innere Gruppen für die Interaktion (kein Konflikt mit Bloom/Loop), erst nach dem Bloom aktiv
- `data-logo-interactive="false"` schaltet sie ab

## v1.0.0

- Logo als Inline-SVG (`data-logo-bloom`): Bloom-Intro einmal, danach nahtloser 7-s-Idle-Loop – beides aus Figma Motion übernommen
- Text-Reveal mit Bounce (`data-load`), startet 700 ms nach dem Bloom
- Farben per Attribut oder CSS-Variable, Modi `auto` / `bloom` / `idle` / `static`
- `prefers-reduced-motion`, Pause außerhalb des Viewports, `linear()`-Fallback
