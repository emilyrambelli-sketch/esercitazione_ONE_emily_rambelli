# emy's studio — sito di Emily Rambelli

Sito portfolio in HTML, CSS e JavaScript, senza librerie esterne a parte la griglia di Bootstrap.
Si apre con un doppio clic su `index.html`.

## Struttura (boilerplate)

```
emys-studio-sito/
├── index.html              home a pagina unica con menu ad ancore
├── skruvsta.html           progetto: libretto sfogliabile
├── ghost-and-tonic.html    progetto: branding e manuale sfogliabile
├── css/
│   ├── bootstrap-grid.min.css   griglia a 12 colonne
│   ├── main.css                 font, colori, scala tipografica responsive
│   └── style.css                componenti e layout
├── js/
│   └── main.js             tutte le interazioni
├── img/                    immagini ottimizzate per il web
└── assets/
    ├── fonts/              Clash Display e DM Sans (@font-face)
    └── favicon.png
```

## Cosa c'è dalle lezioni

- **HTML**: meta charset, viewport, title e description, favicon, entità, modulo con input, radio, checkbox e textarea.
- **Architettura e navigazione**: navigazione primaria con menu ad ancore, hamburger su tablet e smartphone, navigazione secondaria a schede (filtri), briciole di pane, navigazione contestuale (progetto successivo) e di servizio nel footer. La voce della sezione visibile si accende ("dove sono?").
- **Griglia**: 12 colonne con gronde da 24px, margini extra-griglia, sfondi al vivo.
- **Tipografia web**: font interni con @font-face, interlinea intorno al 140%, giustezza massima di circa 70 battute, bandiera a sinistra. Media query a 992px e 767px: su smartphone il testo resta a 18px (non è uno zoom out).
- **CSS 5**: transform e transition sugli hover, @keyframes (entrata del titolo e pulsazione del badge), classi aggiunte da JavaScript per far comparire gli elementi.
- **JavaScript**: menu, filtri, fascia che si apre e si chiude (slideDown/slideUp), lightbox, sfogliatore con frecce, tastiera e swipe, controllo del modulo.
- **Usabilità e accessibilità**: contrasti WCAG AA verificati, testi alternativi, link "salta al contenuto", focus visibile, tasto Esc, messaggi d'errore vicino ai campi, rispetto di "riduci movimento".
