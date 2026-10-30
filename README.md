[![readme-cover](./static/meta.png)](https://safareig.netlify.app/)

# Safareig

El teu aperitiu setmanal on analitzem com la tecnologia està canviant la societat que ens envolta. Cada dilluns, en 20 minuts, i exclusivament en català.

# Canvis a la pàgina

## Versió 1.3 — 12.06.21

### Novetats

- Donem la benvinguda a [La Bugada](https://safareig.netlify.app/bugada), que ara està integrada i forma part de la pàgina de Safareig.
- A més, si vols rebre el proper article de La Bugada a la teva bústia de correu, podràs subscriure't al butlletí a través d'un formulari al final de la pàgina.
- Tenim una nova barra de menú que et permetrà navegar pels diferents racons de la pàgina.

### Millores

- Al final de [qualsevol peça de La Bugada](https://safareig.netlify.app/bugada/dispo-world), hi apareixen els corresponents articles adjacents.
- El catxe de la web és força més agressiu, fent-la més àgil, disponible sense línia, i donant-li un comportament semblant a una app.
- Tots els enllaços interns a la pàgina són molt més ràpids, sense necessitat d'obrir una pestanya nova cada vegada.

## Versió 1.2 — 03.03.21

### Novetats

- Els capítols relacionats es generen ara de manera totalment aleatòria.
- Som (una mica més) SEO-friendly: el meta de cada pàgina es nodreix amb les notes del capítol.

### Millores

- Possibilitat de seguir a Safareig des de la pàgina de capítol.

## Versió 1.1 — 25.01.21

### Novetats

- Navegació per pàgines: cada capítol viu a la seva URL.
- Cada pàgina de capítol té un mòdul de capítols relacionats. Ara per ara, els capítols són estàtics — que els escollim nosaltres, vaja. En un futur els generarem dinàmicament en funció del capítol relacionat.
- També a la pàgina de capítol, ara és possible compartir-lo a Twitter.
- Botó per a escoltar un capítol aleatori a la pàgina d'inici.
- [Pàgina 404](https://safareig.netlify.app/upsss) — que esperem mai hagis de visitar, però per si de cas.

### Millores

- Art de la coberta sense la paraula "Safareig" a la pàgina d'inici.
- Noves icones — entre elles la de `Notes del Capítol`, que ara és un subtítol.
- Espaiats entre contenidors, radis de les cartes, i mides de les fonts més consistents.
- Els títols de les cartes sempre es mostren en línia.

# Desenvolupament

La pàgina està feta amb [Gatsby](https://www.gatsbyjs.com) i necessita Node.js 22 (vegeu `.nvmrc`).

```bash
npm ci
npm run develop
```

Els capítols es generen a partir del feed RSS del podcast, de manera que tant `develop` com `build` necessiten accés a `media.rss.com`.
