const express = require("express");
const cors = require("cors");
const path = require("path");
const { InferenceClient } = require("@huggingface/inference");

const app = express();
const PORT = process.env.PORT || 3000;
app.use(cors({ origin: process.env.CORS_ORIGIN || true }));
app.use(express.json({ limit: "2mb" }));
app.use(express.static(path.join(__dirname, "..", "public")));

app.post("/api/generate", async (req, res) => {
  try {
    const prompt = String(req.body.prompt || "").trim();
    const style = String(req.body.style || "realistic");
    if (!prompt) return res.status(400).json({ error: "Prompt likhiye." });
    if (prompt.length > 1000) return res.status(400).json({ error: "Prompt 1000 characters se chhota rakhein." });

    const token = process.env.HF_TOKEN;
    if (!token) {
      return res.status(503).json({
        error: "Hugging Face token set nahi hai. README mein diye gaye setup steps follow karein."
      });
    }

    // Token remains on the server; it is never sent to the browser/app.
    const client = new InferenceClient(token);
    const model = process.env.HF_IMAGE_MODEL || "black-forest-labs/FLUX.1-schnell";
    const fullPrompt = `${prompt}. Visual style: ${style}.`;
    const imageBlob = await client.textToImage({
      provider: "auto",
      model,
      inputs: fullPrompt,
      parameters: { num_inference_steps: 5 }
    });
    const buffer = Buffer.from(await imageBlob.arrayBuffer());
    const mime = imageBlob.type || "image/png";
    res.json({ image: `data:${mime};base64,${buffer.toString("base64")}` });
  } catch (error) {
    console.error("Image generation error:", error);
    const msg = String(error.message || "Unknown provider error");
    const status = /rate|quota|credit|payment/i.test(msg) ? 429 : 502;
    res.status(status).json({
      error: status === 429
        ? "Provider ki free usage limit ya quota abhi khatam/limit ho sakti hai. Baad mein try karein ya provider dashboard check karein."
        : `AI provider se image nahi bani: ${msg.slice(0, 220)}`
    });
  }
});

app.get("*", (req, res) => res.sendFile(path.join(__dirname, "..", "public", "index.html")));
app.listen(PORT, () => console.log(`AI Pixel Studio running at http://localhost:${PORT}`));