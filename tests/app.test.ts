import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../src/app";

describe("PulseBoard API", () => {
  it("returns localized health message", async () => {
    const app = createApp();
    const server = app.listen(0);
    const addr = server.address();
    const port = typeof addr === "object" && addr ? addr.port : 3000;

    try {
      const res = await fetch(`http://127.0.0.1:${port}/health?lang=es`);
      const body = (await res.json()) as { ok: boolean; message: string };
      assert.equal(res.status, 200);
      assert.equal(body.ok, true);
      assert.match(body.message, /operativos/i);
    } finally {
      server.close();
    }
  });
});