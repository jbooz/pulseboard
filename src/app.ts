import express, { Request, Response, NextFunction } from "express";
import { t } from "./i18n";

export interface ServiceStatus {
  name: string;
  healthy: boolean;
  updatedAt: string;
}

export function createApp() {
  const app = express();
  app.use(express.json());

  const services = new Map<string, ServiceStatus>();

  app.get("/health", (req: Request, res: Response) => {
    const lang = typeof req.query.lang === "string" ? req.query.lang : "en";
    res.json({ ok: true, message: t(lang, "status_ok") });
  });

  app.get("/", (req: Request, res: Response) => {
    const lang = typeof req.query.lang === "string" ? req.query.lang : "en";
    const items = Array.from(services.values())
      .map(
        (s) =>
          `<li><strong>${s.name}</strong>: ${s.healthy ? "UP" : "DOWN"} (${s.updatedAt})</li>`
      )
      .join("");

    res.type("html").send(`<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>PulseBoard</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 720px; margin: 2rem auto; padding: 0 1rem; }
    main { border: 1px solid #ddd; border-radius: 8px; padding: 1.25rem; }
  </style>
</head>
<body>
  <main>
    <h1>PulseBoard</h1>
    <p role="status">${t(lang, "status_ok")}</p>
    <ul>${items}</ul>
  </main>
</body>
</html>`);
  });

  app.post("/api/services", (req: Request, res: Response) => {
    const { name, healthy = true } = req.body ?? {};
    if (!name || typeof name !== "string") {
      return res.status(400).json({ error: "name is required" });
    }
    const entry: ServiceStatus = {
      name,
      healthy: Boolean(healthy),
      updatedAt: new Date().toISOString(),
    };
    services.set(name, entry);
    console.log(JSON.stringify({ level: "info", msg: "service_upserted", name }));
    return res.status(201).json(entry);
  });

  app.get("/api/boom", () => {
    throw new Error("Simulated unhandled error");
  });

  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error(JSON.stringify({ level: "error", msg: err.message }));
    res.status(500).json({ error: "Internal server error" });
  });

  return app;
}