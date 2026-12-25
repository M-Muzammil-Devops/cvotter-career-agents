// Checks the sample jobs site network and page actions.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { ActionRegistry } from "../runtime/actions.js";
import { AgentNetwork, validateNetwork } from "../runtime/kernel.js";
import { StubDocument } from "./stub_document.mjs";
import { StubOption } from "./stub_option.mjs";

const NETWORK_NAME = "sample_employer_jobs";
const BASE = "http://localhost:8081";

globalThis.document = StubDocument.fromHtml(await readFile(new URL("../index.html", import.meta.url), "utf8"), `${BASE}/`);
globalThis.Option = StubOption;

const { App } = await import("../script.js");
const { registerActions } = await import("../site-actions.js");
const { JobsData } = await import("../jobs-data.js");

test("jobs network is valid and has two agents", async () => {
  const config = JSON.parse(await readFile(new URL(`../${NETWORK_NAME}.network.json`, import.meta.url), "utf8"));
  const manifest = JSON.parse(await readFile(new URL("../agent-manifest.json", import.meta.url), "utf8"));
  const network = new AgentNetwork(config, NETWORK_NAME);
  validateNetwork(network);
  assert.equal(manifest.networks[0].front_man, "jobs_guide");
  const names = config.tools.filter((tool) => tool.instructions).map((tool) => tool.name);
  assert.deepEqual(names.sort(), ["jobs_catalog", "jobs_guide"]);
});

test("jobs list and details stay on the sample catalog", async () => {
  const registry = new ActionRegistry();
  await registerActions({
    register: registry.register.bind(registry, { base: BASE, network: NETWORK_NAME }),
  });
  const names = registry.catalog({ base: BASE, network: NETWORK_NAME }).map((item) => item.name).sort();
  assert.deepEqual(names, ["get_job_details", "get_jobs_state", "list_open_jobs", "select_job"]);
  const listed = App.page.listOpenJobs();
  assert.equal(listed.ok, true);
  assert.equal(listed.jobs.length, JobsData.list().length);
  const details = App.page.getJobDetails("frontend-dev");
  assert.equal(details.ok, true);
  assert.equal(details.job.title, "Frontend Developer");
  const missing = App.page.getJobDetails("not-a-job");
  assert.equal(missing.ok, false);
});

test("selecting a job changes the page state", () => {
  const before = App.page.getState();
  const selected = App.page.selectJob("qa-tester");
  assert.equal(selected.ok, true);
  assert.equal(selected.selected.id, "qa-tester");
  assert.equal(selected.version, before.version + 1);
});
