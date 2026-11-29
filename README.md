# Safareig

La web de **Safareig**, un podcast setmanal en català sobre com la tecnologia canvia la societat, i dels articles de La Bugada. El podcast ja no publica capítols nous; la web segueix en línia a **https://safareig.netlify.app**.

## Stack

Gatsby 5 + React 19. Els capítols surten del feed RSS del podcast; els articles de La Bugada són Markdown a `content/articles/`.

## Desenvolupament

```bash
npm ci
npm run develop   # servidor local a localhost:8000
npm run format    # Prettier
```

Node: `.nvmrc`. Tant `develop` com `build` necessiten accés a `media.rss.com` per llegir el feed.

## Desplegament

Netlify construeix i publica cada push a `master`. No hi ha CI.

## Més

Historial de canvis de la web: [CHANGELOG.md](CHANGELOG.md).
