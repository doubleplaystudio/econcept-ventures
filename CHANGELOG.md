# Changelog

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
