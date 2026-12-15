# eConcept Ventures – Intro

Webflow Custom Code für die eConcept-Ventures-Website. Aktuell: Logo-Animation (Bloom → Idle Loop) und Text-Reveal mit Bounce auf der Coming-Soon-Seite.

```
intro/intro.js        Modul: Logo als Inline-SVG, Bloom + Idle Loop, Text-Reveal
example/index.html    lokale Testseite (Replay-Button unten rechts)
```

Die Animation ist 1:1 aus Figma Motion übernommen (Datei „velpTEC / e-Concept“, Frames „eConcept Logo – Bloom (Motion)“ und „eConcept Logo – Idle Loop 7s (Motion)“). Kein Lottie, kein GSAP, keine Library: das Logo besteht aus 5 Pfaden, die sich nur über `scale`, `rotate` und `opacity` bewegen (CSS, GPU).

## 1. Dateien hosten

Per jsDelivr über ein Release-Tag:

```
https://cdn.jsdelivr.net/gh/doubleplaystudio/econcept-ventures@v1.8.0/intro/intro.js
```

## 2. Struktur im Webflow-Designer

| Element | Attribut | Hinweis |
|---|---|---|
| Logo-Container (leerer Div) | `data-logo-bloom` | Größe über die Breite in Webflow steuern (z. B. `6rem`). Das Script füllt den Div mit dem SVG. |
| Headline | `data-load` | blendet mit Bounce von unten ein |
| `<span>` in der Headline (z. B. „etwas Großes.“) | `data-load` | eigener Schritt nach der Headline. Ein `<br>` am Anfang des Spans ist ok, das Script zieht ihn davor. |
| Nav-Logo, Footer-Text, Footer-Links | `data-load-ui` | blendet ruhig ein, ohne Bounce. Obere Bildschirmhälfte gleitet von oben (zusammen mit dem Logo-Start), untere von unten (nach dem letzten Textelement). Mehrere Elemente je Seite laufen gestaffelt. `data-load-ui="top"` / `"bottom"` erzwingt die Richtung. |
| Subline, Button, … | `data-load` | Reihenfolge = DOM-Reihenfolge, gestaffelt. `data-load="3"` überschreibt die Position. |

### Optionen am Logo-Container

| Attribut | Default | Wirkung |
|---|---|---|
| `data-logo-bloom` | (leer) = `auto` | `auto`: Bloom einmal, danach Idle Loop · `bloom`: nur Bloom · `idle`: nur Loop (z. B. Footer) · `static`: ohne Bewegung |
| `data-logo-style` | `bloom` | `bloom`: Double-Play-Version (Bloom → Idle-Loop, interaktiver Stern) · `draw`: Lovable-Vorlage 1:1 (Blätter fliegen ein, Kontur zeichnet sich, Füllung, Stern dreht ein, danach Dauer-Rotation 360° in 900 s, ohne Interaktion). Zum Vergleichen ohne Umbau: `?logo=draw` bzw. `?logo=bloom` an die URL hängen. Für die Lovable-Optik zusätzlich: Logo-Div Opacity 55 %, `data-logo-petal="#223306"`, `data-logo-star="#aed649"`. Konturfarbe: `--logo-stroke` (Default `#5a7a22`) |
| `data-logo-petal` | `#223306` | Farbe der Blätter. Auf dem dunklen Hintergrund z. B. `#aed649` |
| `data-logo-star` | `#8f9880` | Farbe des Sterns. Auf dem dunklen Hintergrund z. B. `#d6dcc9` |
| `data-logo-interactive` | an | Hover, Magnet und Klick (siehe unten). `false` = aus, z. B. für ein Nav-Logo, das verlinkt |
| `data-text-after` | `700` | ms nach Start des Blooms, ab denen der Text startet |
| `data-logo-label` | `eConcept Ventures` | Screenreader-Text. Leer lassen (`data-logo-label=""`) = dekorativ (`aria-hidden`) |

Statt der Farb-Attribute gehen auch die CSS-Variablen `--logo-petal` / `--logo-star` (Custom Properties in Webflow).

### Sprache DE / EN (ab v1.5.0)

| Element | Attribut | Hinweis |
|---|---|---|
| Blöcke je Sprache (H1, Fließtext, …) | `data-lang="de"` / `data-lang="en"` | Im Designer beide Versionen anlegen; die andere Sprache wird ausgeblendet. Freie Formatierung pro Sprache (Spans, `.logo-o`, Umbrüche). `data-load` auf beiden Versionen lassen. |
| Einfache Texte ohne Kindelemente (Footer-Links, Button-Texte) | `data-en="Imprint"` bzw. `data-de="…"` | Tauscht nur den Text. Fehlt ein Attribut, gilt der Designer-Text. |
| Umschalter | `data-lang-option="de"` / `data-lang-option="en"` | Je ein Eintrag; der aktive bekommt die Klasse `is-active` (in Webflow als Combo-Class stylen). Alternativ ein einzelnes Element mit `data-lang-toggle` (wechselt hin und her). **OSMO Toggle Switch:** `data-lang-option` direkt auf die beiden `[data-toggle-btn]`-Buttons; Startzustand, Pill-Position und Pfeiltasten werden synchronisiert. |
| Seitentitel (optional) | `data-title-de` / `data-title-en` am `<html>` | Im Head-Script ergänzen: `document.documentElement.dataset.titleEn = '…'` |

Beim Wechsel blendet die Inhaltsgruppe (alle `data-load`-Elemente: Headline, Subline, Copy-Button) kurz aus und kommen mit demselben Bounce-Reveal wie beim Laden wieder rein, inkl. Logo-o. Der Toggle (auch wenn er `data-load` trägt), Nav, Footer und das große Logo bleiben stehen. `data-load` nicht verschachteln: entweder auf den Wrapper oder auf die Sprachblöcke darin.

Reihenfolge der Sprachwahl: `?lang=en` in der URL → zuletzt gewählte Sprache → Browsersprache → Deutsch. Crawler sehen immer Deutsch.

**SEO:** Es gibt eine URL. Google indexiert die deutsche Version; die englische ist für Besucher, nicht für die Suche. Für eine indexierte EN-Version (`/en`, hreflang) wäre Webflow Localization nötig – lohnt sich, sobald die richtige Website steht.

### Hover-Link (ab v1.7.0)

Attribut **`data-hover-link`** (oder `hover-link`) auf einen Link: 1px-Unterstreichung in Textfarbe. Hover → Text wird grün (`#aed649`), die Linie zieht sich nach rechts zurück; beim Verlassen wächst sie von links nach (0,3 s). Touch: grün beim Antippen. Andere Hover-Farbe: CSS-Variable `--hover-link-color`. Schriftgröße, Farbe und Abstände kommen aus der Klasse in Webflow.

## 3. Custom Code

**Page Settings → Inside `<head>`** (verhindert Aufblitzen des Textes; nach 4 s wird er auf jeden Fall sichtbar, auch wenn das Script mal nicht lädt):

```html
<script>
  /* Sprache vor dem ersten Paint: ?lang= → gespeicherte Wahl → Browsersprache → Deutsch */
  (function () {
    var l; try { l = new URLSearchParams(location.search).get('lang') || localStorage.getItem('ec-lang'); } catch (e) {}
    /* Crawler (Google rendert mit en-US) sehen immer Deutsch – sonst würde die Seite auf Englisch indexiert */
    if (l !== 'de' && l !== 'en') l = /bot|crawl|spider|slurp/i.test(navigator.userAgent) || /^de/i.test(navigator.language || '') ? 'de' : 'en';
    document.documentElement.lang = l;
  })();
</script>
<script>
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('ec-js');
    setTimeout(function () { document.documentElement.classList.add('ec-fallback'); }, 4000);
  }
</script>
<style>
  html.ec-js:not(.ec-fallback) :is([data-load],[data-load-ui]):not(.is-in){opacity:0}
  [data-logo-bloom]{aspect-ratio:1/1}
  html[lang^="de"] [data-lang="en"], html[lang^="en"] [data-lang="de"]{display:none!important}
</style>
```

**Page Settings → Before `</body>`:**

```html
<script src="https://cdn.jsdelivr.net/gh/doubleplaystudio/econcept-ventures@v1.8.0/intro/intro.js"></script>
```

Wichtig: Den alten Text-Reveal-Code (`ld-js` / `data-load` aus dem ersten Schritt) aus dem Head entfernen. Er ist hier enthalten.

## 4. Ablauf

| Zeit | Logo | Text |
|---|---|---|
| 0 ms | Stern ploppt auf (Scale 0.4 → 1, Spring), dreht 45° ein | – |
| 300 ms | Blätter wachsen im Uhrzeigersinn aus der Mitte (je 130 ms versetzt, 0.95 s, Spring Bounce 0.15) | – |
| 700 ms | Logo läuft weiter aus (Windrad, 25° über 2,05 s) | Headline, Span, Subline, Button im Abstand von 120 ms |
| 250 ms | – | Nav (`data-load-ui`) gleitet von oben ein |
| 2,05 s | Wechsel auf Idle Loop – ohne Sprung, beide Zustände starten/enden in der Ruheposition | – |
| ~1,4 s | – | Footer (`data-load-ui`) gleitet von unten ein, gestaffelt |
| danach | 7-s-Loop: durchgehende Atemwelle im Uhrzeigersinn durch die Blätter (104,5 %, 3°, je Blatt 1,75 s versetzt, ohne Pause), Stern dreht gleichmäßig weiter (90° je 7 s, ohne Stopp; Anlauf nach dem Bloom über 14 s) | – |

### Interaktion (ab v1.1.0, nach dem Bloom aktiv)

| Auslöser | Wirkung |
|---|---|
| Maus in der Nähe (bis 2,5 × Sternbreite, mind. 120 px) | Stern wird leicht zum Cursor gezogen (Magnet) |
| Hover auf dem Stern | Stern dreht mit Feder 90° weiter, Blätter gehen im Uhrzeigersinn leicht auf (106 %) |
| Klick / Tap aufs Logo | Stern dreht eine ganze Runde, Blätter ploppen kurz auf (114 %) |

Der Stern dreht immer weiter im Uhrzeigersinn. Wegen der 4 Zacken sieht jede Endposition aus wie die Ruheposition. Nur die sichtbaren Formen reagieren; Klicks auf die leeren Ecken des Logo-Quadrats gehen an die Seite darunter durch. Die Interaktion läuft auf eigenen inneren Gruppen und stört Bloom und Loop nicht. Stärke und Tempo stehen oben im Interaktions-Block von `intro.js` (`HOVER_SPIN`, `HOVER_SCALE`, `CLICK_SCALE`, `MAGNET`, `MAGNET_RADIUS`).

## 5. Hinweise

- **Copy Email (Baseline):** Der Copied-Zustand ist hier eConcept-Grün `#628508` statt Baseline-Blau. Hover/Focus liegt dazwischen (`#42590e`). Andere Farben: CSS-Variablen `--copy-active` / `--copy-hover` auf dem Button setzen.

- **Designer-Vorschau:** Custom Code läuft im Designer nicht. Testen auf Staging (`*.webflow.io`).
- **`prefers-reduced-motion`:** Logo steht still, Text ist sofort sichtbar.
- **Performance:** Der Loop pausiert, sobald das Logo aus dem Bild gescrollt ist.
- **Ältere Browser:** Die Spring-Kurve nutzt `linear()`-Easing (alle aktuellen Browser, Safari ab 17.2). Ohne Support greift eine `cubic-bezier`-Kurve, dann fehlt nur das leichte Überschwingen.
- **Replay / Page-Transitions:** `EconceptIntro.replay()` spielt Bloom und Text erneut ab, `EconceptIntro.refresh()` initialisiert neu eingefügte Logos.
- **Event:** Nach dem Bloom feuert `logo-bloom:done` am Logo-Container (bubbelt).
- **Animation ändern:** In Figma anpassen, dann Keyframes/Easing im CSS-Block von `intro.js` nachziehen (Figma liefert die Werte über die Motion-Inspect-Daten).

## Releases

Jede Änderung bekommt ein neues Tag (`vX.Y.Z`) und einen Eintrag in `CHANGELOG.md`. In Webflow danach die Versionsnummer in der Script-URL anheben. jsDelivr cached Tags dauerhaft, deshalb nie ein bestehendes Tag überschreiben.
