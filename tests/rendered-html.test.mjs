import assert from "node:assert/strict";
import test from "node:test";

async function render(extraHeaders = {}) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html", ...extraHeaders },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("renderiza guia completo em português", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /<html[^>]*lang="pt-BR"/);
  assert.doesNotMatch(html, /name="codex-preview"/);
  assert.match(html, /Kiro SDD Field Guide/);
  assert.match(html, /aria-label="Buscar no guia"/);
  assert.match(html, /Requirements/);
  assert.match(html, /Design/);
  assert.match(html, /Tasks/);
});

test("metadados não confiam em cabeçalhos recebidos", async () => {
  const response = await render({ "x-forwarded-host": "untrusted.invalid", "x-forwarded-proto": "https" });
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /<html[^>]*lang="pt-BR"/);
  assert.doesNotMatch(html, /name="codex-preview"/);
  assert.match(html, /https:\/\/leoportogtr86\.github\.io\/kiro-sdd-field-guide-pt\/og\.png/);
  assert.doesNotMatch(html, /untrusted\.invalid/);
});

