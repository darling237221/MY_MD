# Chat Mistral (MY_MD)

App web minimale de chat propulsée par l'API Mistral via le SDK TypeScript officiel
[`@mistralai/mistralai`](https://www.npmjs.com/package/@mistralai/mistralai).

- Modèle : `mistral-small-latest`
- Interface de chat simple (HTML/CSS/JS, sans framework)
- La clé `MISTRAL_API_KEY` reste côté serveur ; le navigateur ne la connaît jamais

## Structure

```
server.js         # Serveur Express + appel à l'API Mistral
public/index.html # Interface de chat
.env.example      # Modèle de configuration
```

## Installation

```bash
npm install
```

## Configuration

Créez un fichier `.env` à partir de l'exemple, ou exportez la variable d'environnement directement :

```bash
cp .env.example .env
# puis éditez .env avec votre clé : https://console.mistral.ai/api-keys/
export MISTRAL_API_KEY="votre-clé"
```

Note : `server.js` lit `process.env.MISTRAL_API_KEY`. Pour charger automatiquement le fichier `.env`, lancez le serveur avec :

```bash
node --env-file=.env server.js
```

## Exécution locale

```bash
npm start
# ou, pour charger automatiquement .env :
node --env-file=.env server.js
```

Ouvrez ensuite [http://localhost:3000](http://localhost:3000) dans votre navigateur.
