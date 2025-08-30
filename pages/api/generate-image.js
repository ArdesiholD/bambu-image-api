import OpenAI from "openai";

export const config = { api: { bodyParser: { sizeLimit: "12mb" } } };

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).send("Method not allowed");

  try {
    const { prompt = "", referenceDataUrl = null, size = "1024x1024" } = req.body || {};
    if (!process.env.OPENAI_API_KEY) return res.status(500).send("Missing OPENAI_API_KEY");

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const fullPrompt = [
      "Crea un'immagine pulita, alta qualità, adatta come render 3D statico.",
      referenceDataUrl ? "Ispirati alla foto allegata per posa/espressione (non copiare testo o watermark)." : null,
      prompt,
    ].filter(Boolean).join("\n\n");

    const out = await openai.images.generate({
      model: "gpt-image-1",
      prompt: fullPrompt,
      size,
      n: 1,
      response_format: "b64_json",
    });

    const b64 = out.data?.[0]?.b64_json;
    if (!b64) return res.status(500).send("No image returned");
    res.status(200).json({ generatedImageDataUrl: `data:image/png;base64,${b64}` });
  } catch (err) {
    console.error(err);
    res.status(500).send(err.message || "Image generation failed");
  }
}
