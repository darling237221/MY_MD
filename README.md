# Chat Mistral (MY_MD)

App web minimale de chat propulsée par l'API Mistral via le SDK TypeScript officiel
[`@mistralai/mistralai`](https://www.npmjs.com/package/@mistralai/mistralai).

- Modèle : `mistral-small-latest`
- Interface de chat simple (HTML/CSS/JS, sans framework)
- La clé `MISTRAL_API_KEY` reste côté serveur ; le navigateur ne la connaît jamais
- Deux modes d'exécution : serveur local (Express) ou Netlify (fonction serverless)

## Structure

```
server.js                  # Serveur Express (exécution locale)
lib/chat-handler.mjs       # Logique partagée (validation + appel API Mistral)
netlify/functions/chat.mjs # Fonction Netlify (expose POST /api/chat)
public/index.html          # Interface de chat
netlify.toml               # Configuration de déploiement Netlify
.env.example               # Modèle de configuration locale
```

## Installation

```bash
npm install
```

## Exécution locale

```bash
cp .env.example .env   # puis collez votre clé depuis https://console.mistral.ai/api-keys/
node --env-file=.env server.js
```

Ouvrez ensuite [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## Déploiement sur Netlify

Le site est prêt pour Netlify : les fichiers statiques sont servis depuis `public/`
et la fonction serverless `netlify/functions/chat.mjs` expose `POST /api/chat`.

### Option A — depuis l'interface Netlify

1. Poussez ce dépôt sur GitHub, puis dans Netlify : **Add new site → Import an existing project → GitHub** et sélectionnez `darling237221/MY_MD`.
2. Laissez les réglages par défaut : `netlify.toml` définit déjà le dossier statique (`public`) et le dossier des fonctions.
3. Dans **Site configuration → Environment variables**, ajoutez `MISTRAL_API_KEY` avec votre clé.
4. Cliquez sur **Deploy**.

### Option B — avec la CLI Netlify

```bash
npm install -g netlify-cli
netlify login
netlify init
netlify env:set MISTRAL_API_KEY "votre-clé"
netlify deploy --build --prod
```

> Ne mettez jamais la clé `MISTRAL_API_KEY` dans le code ou dans un fichier versionné :
> elle doit uniquement être définie comme variable d'environnement (fichier `.env` local
> non commité, ou variable d'environnement Netlify).
