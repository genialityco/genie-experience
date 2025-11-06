import { onRequest } from "firebase-functions/v2/https";
import { defineSecret } from "firebase-functions/params";
import { initializeApp } from "firebase-admin/app";
import { getStorage } from "firebase-admin/storage";
import { randomUUID } from "crypto";
import { GoogleGenAI } from "@google/genai";

initializeApp();
const GEMINI_API_KEY = defineSecret("GEMINI_API_KEY");

async function readInputImage(input: {
  inputUrl?: string;
  inputB64?: string;
  mime?: string;
}) {
  if (input.inputB64) {
    const pure = input.inputB64.includes(",")
      ? input.inputB64.split(",")[1]
      : input.inputB64;
    const buf = Buffer.from(pure, "base64");
    const mime = input.mime?.startsWith("image/") ? input.mime : "image/png";
    return { bytes: new Uint8Array(buf), mime };
  }
  if (!input.inputUrl) throw new Error("Falta inputUrl o inputB64");
  const r = await fetch(input.inputUrl);
  if (!r.ok) throw new Error(`No puedo descargar inputUrl (${r.status})`);
  const ab = await r.arrayBuffer();
  const ct = r.headers.get("content-type") || "";
  const mime = ct.startsWith("image/") ? ct : "image/png";
  return { bytes: new Uint8Array(ab), mime };
}

async function saveToGCS(png: Uint8Array, outPrefix = "ai-renders") {
  const bucket = getStorage().bucket();
  const taskId = randomUUID();
  const outPath = `${outPrefix}/${taskId}/output.png`;
  const token = randomUUID();
  await bucket.file(outPath).save(Buffer.from(png), {
    contentType: "image/png",
    resumable: false,
    metadata: { metadata: { firebaseStorageDownloadTokens: token } },
  });
  const url = `https://firebasestorage.googleapis.com/v0/b/${
    bucket.name
  }/o/${encodeURIComponent(outPath)}?alt=media&token=${token}`;
  return { url, outPath, taskId };
}

export const generateImageGemini = onRequest(
  {
    region: "us-central1",
    timeoutSeconds: 540,
    memory: "1GiB",
    secrets: [GEMINI_API_KEY],
  },
  async (req, res): Promise<void> => {
    try {
      // CORS
      res.set("Access-Control-Allow-Origin", "*");
      res.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
      if (req.method === "OPTIONS") {
        res.status(204).end();
        return;
      }
      if (req.method !== "POST") {
        res.status(405).json({ error: "Use POST" });
        return;
      }

      const {
        prompt,
        inputUrl,
        inputB64,
        mime,
        model = "gemini-2.5-flash-image-preview",
        saveToStorage = false,
        outPrefix = "ai-renders",
      } = req.body || {};

      if (!prompt) {
        res.status(400).json({ error: "Falta prompt" });
        return;
      }
      if (!inputUrl && !inputB64) {
        res.status(400).json({ error: "Falta inputUrl o inputB64" });
        return;
      }

      const { bytes, mime: inMime } = await readInputImage({
        inputUrl,
        inputB64,
        mime,
      });

      const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY.value() });
      const parts = [
        { text: String(prompt) },
        {
          inlineData: {
            mimeType: inMime,
            data: Buffer.from(bytes).toString("base64"),
          },
        },
      ];

      const response = await ai.models.generateContent({
        model,
        contents: [{ role: "user", parts }],
      });

      const cand = response.candidates?.[0];
      if (!cand) {
        res.status(502).json({ error: "Gemini sin candidatos" });
        return;
      }

      const imagePart = cand.content?.parts?.find((p: any) =>
        p.inlineData?.mimeType?.startsWith("image/")
      );
      const b64 = imagePart?.inlineData?.data as string | undefined;
      if (!b64) {
        const txt =
          cand.content?.parts
            ?.filter((p: any) => p.text)
            .map((p: any) => p.text)
            .join(" ") || "Sin texto";
        res
          .status(502)
          .json({
            error: "Gemini no devolvió imagen",
            text: txt.slice(0, 500),
          });
        return;
      }

      const pngBytes = Buffer.from(b64, "base64");
      if (saveToStorage) {
        const saved = await saveToGCS(new Uint8Array(pngBytes), outPrefix);
        res.json({
          status: "done",
          model,
          mime: "image/png",
          url: saved.url,
          outputPath: saved.outPath,
          taskId: saved.taskId,
        });
        return;
      } else {
        res.json({
          status: "done",
          model,
          mime: "image/png",
          b64: `data:image/png;base64,${b64}`,
        });
        return;
      }
    } catch (e: any) {
      const msg = e?.message || String(e);
      const isQuota = /quota|429/i.test(msg);
      res.status(isQuota ? 429 : 500).json({ error: msg });
      return;
    }
  }
);
