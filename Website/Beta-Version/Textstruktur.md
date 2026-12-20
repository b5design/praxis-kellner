# Textstruktur Leistungen und Wissensmagazin (Runde 16)

Alle Leistungsseiten und Wissensartikel verwenden dieselben Textbausteine. Live-Ansicht: `textbausteine.html` (im Dummy über „Dummy-Optionen“ verlinkt).

## Layout-Varianten (Dummy-Optionen, „Textlayout“)

| Variante | Leistungsseiten | Wissensartikel |
|---|---|---|
| A · Wissen zentriert, Leistungen mit Titelspalte (Standard) | Bausteinüberschrift links, Text rechts | mittige Lesespalte (ca. 860 px), Headline oben linksbündig |
| B · Beide mit Titelspalte | Bausteinüberschrift links, Text rechts | Abschnittsüberschrift links, Text rechts |

Teaser, Hinweise und Info-Boxen stehen bei Titelspalte in der rechten Textspalte. Graue Linien über Überschriften und zwischen Stichpunkten entfallen.

## Elemente

| Element | HTML / Klasse | Gestaltung | Verwendung |
|---|---|---|---|
| Kicker / Rubrik | `div.label` | 15 px, Versalien | kennzeichnet Abschnitt oder Baustein |
| Seitentitel | `h1` | Hero bzw. 36–68 px | einmal pro Seite |
| Abschnittsheadline | `h2.tx-h2` | 36–68 px, mit Punkt | nur Leistungsseiten („Diagnostik.“) |
| Bausteinüberschrift | `h3.tx-h3` (Leistung), `h2.tx-h3` (Artikel) | 24–30 px, Medium | Überschrift eines Bausteins |
| Subline | `h4.tx-h4` | 19–21 px, Semibold | Gliederung innerhalb eines Bausteins |
| Teaser | `p.tx-lead` | 22–28 px, gelber Strich links | Einstieg, 2–3 Sätze |
| Fließtext | `p` | 18–20 px, Zeilenabstand 1,7 | Normaltext, max. ca. 70 Zeichen/Zeile |
| Stichpunkte | `ul.tx-list`, zweispaltig `ul.tx-list--2` | gelber Strich, keine Linien | Aufzählungen, optional mit Erläuterung |
| Merksatz | `blockquote.tx-quote` | 24–34 px, gelbe Linie links | ein zentraler Satz; echtes Zitat selbst in Anführungszeichen setzen |
| Hinweis | `aside.tx-note` mit `h4` | 17 px auf Grau, volle Breite | „Bitte beachten Sie“, Kassenhinweise |
| Info-Box | `div.tx-box` | Label, 21 px Wert, optional Link | „Passende Leistung“, „Kosten“ |
| Akkordeon | `details` in `.faq` | Grau, abgerundet, auf Weiß | längere Erklärungen (Therapiemethoden) |
| FAQ-Sektion | `section.faq-sec` | grau-beiger Hintergrund, weiße Akkordeons | „Häufige Fragen“, „Fragen zum Thema“ |

## Aufbau als Inhaltsmodell

- **Leistungsseite:** Hero (Titel, Subline) → Überblick → Abschnitte (Kicker, Abschnittsheadline, Bausteine) → FAQ-Sektion → Artikel → weitere Leistungen.
- **Baustein:** optional Kicker, Bausteinüberschrift, Inhalt aus Fließtext, Sublines, Stichpunkten und Zitat; Breite „halb“ oder „voll“.
- **Wissensartikel:** Rubrik, Titel, Autor/Datum, Bild, Teaser, Abschnitte (je Überschrift ein Baustein), Info-Box „Passende Leistung“, FAQ-Sektion, verwandte Artikel.
