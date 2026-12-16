# Osmium

## Avklare data per leilighet

HTML/CSS-versjon av Figma-siden «avklare data per leilo» fra eksamensprosjektet (PRO203).

Sidene ligger i [`avklare-data-per-leilo/`](avklare-data-per-leilo/):

| Side | Fil |
| --- | --- |
| Forside – prosjekter med budsjettslider | `index.html` |
| Vevelstadsaga – prosjektside | `vevelstadsaga.html` |
| Ambera Duquesa – prosjektside | `ambera-duquesa.html` |
| Sollihøgda Plussby – prosjektside | `sollihogda-plussby.html` |
| Hytter – interessekategori | `hytter.html` |
| Feriebolig – interessekategori | `feriebolig.html` |
| Interesseområder – omfang og avklaringer | `interesseomrader.html` |

### Slik åpner du sidene

Åpne `avklare-data-per-leilo/index.html` i en nettleser. Alle sidene lenker til hverandre:

- Prosjektkortene på forsiden åpner prosjektsidene.
- Logoen og «Boliger og prosjekter» i toppfeltet går tilbake til forsiden.
- «Områder»-fanen går til Interesseområder.

### Budsjettslideren

På forsiden kan du **dra prikken** eller **klikke på linjen** for å velge budsjett (2–8 mill. kr i steg på 500 000 kr). Prosjektene som koster mer enn budsjettet skjules, og telleren viser hvor mange som passer. Slideren kan også styres med piltastene.

### Filer

- `css/style.css` – felles stil for alle sidene
- `js/main.js` – budsjettslider, filterfaner og «Meld interesse»-knapper (demo, sender ingenting)
- `bilder/` – bilder hentet fra Figma-filen

Prisene er markedsestimater laget for designet, ikke priser fra Eier.
