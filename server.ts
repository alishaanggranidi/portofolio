// Local server: the site plus the same /api/chat handler that Vercel runs.
import express from "express";
import dotenv from "dotenv";
import { POST } from "./api/chat.ts";

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const app = express();

app.post("/api/chat", express.text({ type: "*/*" }), async (req, res) => {
  const response = await POST(
    new Request("http://localhost/api/chat", { method: "POST", body: req.body || "{}" }),
  );
  res.status(response.status).json(await response.json());
});

if (process.env.NODE_ENV === "production") {
  app.use(express.static("dist"));
  app.use((_req, res) => res.sendFile("index.html", { root: "dist" }));
} else {
  const { createServer } = await import("vite");
  const vite = await createServer({ server: { middlewareMode: true }, appType: "spa" });
  app.use(vite.middlewares);
}

app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
