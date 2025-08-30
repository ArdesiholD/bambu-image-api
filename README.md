# Bambu Image API

Questa è una semplice API serverless per generare immagini con OpenAI e usarle in Framer.

## Uso

1. Carica questa cartella su GitHub come repository (es. `bambu-image-api`).
2. Importa il repo su [Vercel](https://vercel.com).
3. In Vercel → Settings → Environment Variables → aggiungi:
   - **OPENAI_API_KEY** = la tua chiave da https://platform.openai.com
4. Deploy automatico.

Dopo il deploy l'endpoint sarà:

```
https://NOME-PROGETTO.vercel.app/api/generate-image
```

Usalo in Framer passando la prop `apiEndpoint` al componente:

```jsx
<ImageMaker apiEndpoint="https://NOME-PROGETTO.vercel.app/api/generate-image" />
```
