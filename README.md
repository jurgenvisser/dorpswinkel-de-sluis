# Dorpswinkel De Sluis

Informatieve website voor **Dorpswinkel De Sluis** in Zoutkamp. De site is gemaakt als statische website voor de nieuwe vrijwilliger-gedreven dorpswinkel, met een professionele maar dorpse uitstraling die aansluit op Zoutkamp, het water, de visserij en de kleuren van het logo.

## Huidige versie

**DWDS.0.0.0D**

Het versienummer staat centraal in `script.js` als `SITE_VERSION` en wordt automatisch in de footer geplaatst.

## Wat staat er in deze repo?

- `index.html`: de volledige HTML-structuur van de website.
- `styles.css`: alle styling, responsive layout, kleuren, animaties, footer wave en mobiele optimalisaties.
- `script.js`: kleine interactieve functies, waaronder:
  - sticky header gedrag;
  - mobiel menu openen/sluiten;
  - huidige dag markeren bij openingstijden;
  - dynamische winkelstatus `Nu open tot ...` of `Momenteel gesloten`;
  - automatisch copyright-jaar;
  - tonen van het versienummer;
  - mobiele floating terug-naar-boven knop.
- `glyph.png`: losse logo-glyph voor de navigatiebalk.
- `691583759_122101005212355512_5009611965101505792_n.jpg`: hoofdlogo/beeldmateriaal in de hero-card.
- `favicon/`: favicon, app-icon en webmanifest assets.
- `desluis.af`: bronbestand/designbestand voor het logo of ontwerpassets.
- `.gitignore`: sluit macOS `.DS_Store` bestanden uit.

## Belangrijkste inhoud van de website

- Hero-sectie met korte introductie van de dorpswinkel.
- Dynamische statusbadge die laat zien of de winkel open of gesloten is.
- Kerninformatie: knus, dichtbij en vrijwillig.
- Verhaal over de winkel en de rol van het dorp.
- Assortimentkaarten voor dagelijkse boodschappen.
- Openingstijden per dag.
- Contactkaart met adres en placeholders voor contactpersoon, e-mail en telefoon.
- Footer met adres, copyright, credit en versienummer.

## Kleuren

De site gebruikt de kleuren uit het logo als basis:

- Donkerblauw: `#063049`
- Lichtblauw: `#86A2B0`
- Logo-achtergrond: `#FBF4EC`

Aanvullende tinten staan als CSS-variabelen bovenaan in `styles.css`.

## Lokaal draaien

Deze website is statisch en heeft geen build-stap nodig.

Met MAMP:

1. Zet deze map in de MAMP `htdocs` directory.
2. Start MAMP.
3. Open de site via:

```text
http://127.0.0.1:8888/prive/dorpswinkel-de-sluis/
```

## Aanpassen

- Openingstijden staan in `index.html` en de dynamische logica in `script.js` onder `hoursByDay`.
- Het versienummer staat in `script.js` bij `SITE_VERSION`.
- Kleuren, spacing en anchors staan bovenaan in `styles.css` als CSS-variabelen.

## Status

Eerste designversie. De website is bedoeld als informatieve, visuele basis en is nog niet gekoppeld aan een CMS of backend.
