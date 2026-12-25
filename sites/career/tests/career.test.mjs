// Checks the career site network, page actions and confirmation dialog.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { ActionRegistry } from "../runtime/actions.js";
import { AgentNetwork, validateNetwork } from "../runtime/kernel.js";
import { StubDocument } from "./stub_document.mjs";
import { StubOption } from "./stub_option.mjs";

const NETWORK_NAME = "cvotter_career";
const BASE = "http://127.0.0.1:8080";

globalThis.document = StubDocument.fromHtml(await readFile(new URL("../index.html", import.meta.url), "utf8"), `${BASE}/`);
globalThis.Option = StubOption;
const { App } = await import("../script.js");
const { registerActions } = await import("../site-actions.js");
const { AssistantMount } = await import("../site.js");

test("career network is valid and has two agents", async () => {
  const config = JSON.parse(await readFile(new URL(`../${NETWORK_NAME}.network.json`, import.meta.url), "utf8"));
  const manifest = JSON.parse(await readFile(new URL("../agent-manifest.json", import.meta.url), "utf8"));
  const network = new AgentNetwork(config, NETWORK_NAME);
  validateNetwork(network);
  assert.equal(manifest.networks[0].front_man, "career_guide");
  const names = config.tools.filter((tool) => tool.instructions).map((tool) => tool.name);
  assert.deepEqual(names.sort(), ["career_guide", "career_saver"]);
});

test("career actions register and refuse empty text", async () => {
  const registry = new ActionRegistry();
  await registerActions({
    register: registry.register.bind(registry, { base: BASE, network: NETWORK_NAME }),
  });
  const names = registry.catalog({ base: BASE, network: NETWORK_NAME }).map((item) => item.name).sort();
  assert.deepEqual(names, ["fill_cv_draft", "get_career_state", "save_cv_draft", "score_match", "set_cv", "set_job_ad"]);
  const before = App.page.getState().cv;
  const refused = App.page.setCv("   ");
  assert.equal(refused.ok, false);
  assert.equal(App.page.getState().cv, before);
});

test("career match and draft use saved text", () => {
  App.page.setCv("HTML CSS JavaScript Git");
  App.page.setJobAd("Need HTML CSS JavaScript and Git");
  const scored = App.page.scoreMatch();
  assert.equal(scored.ok, true);
  assert.ok(scored.match.score > 0);
  const drafted = App.page.fillDraft();
  assert.equal(drafted.ok, true);
  assert.match(drafted.draft, /Draft CV/);
});

test("save draft refuses a stale version and a missing draft", () => {
  App.page.setCv("HTML CSS");
  App.page.setJobAd("HTML CSS");
  App.page.fillDraft();
  const stale = App.page.saveDraft({ expectedVersion: App.page.version - 1 });
  assert.equal(stale.ok, false);
  const dialog = AssistantMount.reviewDetails("save_cv_draft", { expectedVersion: App.page.version - 1 });
  assert.ok(dialog.refusal);
  const ready = AssistantMount.reviewDetails("save_cv_draft", { expectedVersion: App.page.version });
  assert.equal(ready.refusal, undefined);
  assert.equal(ready.File, "cvotter-draft-cv.txt");
});
