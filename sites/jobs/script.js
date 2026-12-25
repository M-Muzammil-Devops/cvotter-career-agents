/**
 * Sample Employer Jobs page.
 *
 * The listings are made up for this demo. The visitor can open a job and
 * read its requirements. The assistant calls the same methods as the buttons.
 */
import { JobsData } from "./jobs-data.js";

/**
 * Page object shared by the buttons and the assistant.
 */
export class App {
  static page = null;

  /**
   * Start the page once the document is ready.
   */
  static start() {
    if (App.page) {
      return App.page;
    }
    App.page = new JobsPage();
    App.page.bind();
    App.page.render();
    return App.page;
  }

  /**
   * Job ids for action schemas.
   *
   * :return: Sample job ids.
   */
  static catalogIds() {
    return JobsData.ids();
  }
}

/**
 * Holds the selected sample job for this tab.
 */
class JobsPage {
  constructor() {
    this.selectedId = "";
    this.version = 0;
  }

  /**
   * Wire job buttons to selectJob.
   */
  bind() {
    const list = document.querySelector("#job-list");
    if (!list) {
      return;
    }
    list.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-job-id]");
      if (!button) {
        return;
      }
      this.selectJob(button.getAttribute("data-job-id"));
    });
  }

  /**
   * Return a fresh copy of the page state.
   *
   * :return: Plain JSON state.
   */
  getState() {
    return {
      ok: true,
      version: this.version,
      jobs: JobsData.list(),
      selected: this.selectedId ? JobsData.find(this.selectedId) : null,
      pageFacts: {
        siteName: document.querySelector("#site-name")?.textContent.trim() || "Sample Employer Jobs",
        demoNote: document.querySelector("#demo-note")?.textContent.trim() || "",
        applyNote: document.querySelector("#apply-note")?.textContent.trim() || "",
        careerLink: document.querySelector("#career-link")?.href || "",
        careerLinkText: document.querySelector("#career-link")?.textContent.trim() || "",
      },
    };
  }

  /**
   * List the public sample jobs.
   *
   * :return: The listings and a short note.
   */
  listOpenJobs() {
    return {
      ok: true,
      demo: true,
      note: "These are sample jobs for the demo. They are not real openings.",
      jobs: JobsData.list().map((job) => ({
        id: job.id,
        title: job.title,
        team: job.team,
        city: job.city,
        work: job.work,
        summary: job.summary,
      })),
    };
  }

  /**
   * Return one sample job.
   *
   * :param id: Job id.
   * :return: The job, or a refusal.
   */
  getJobDetails(id) {
    const job = JobsData.find(id);
    if (!job) {
      return { ok: false, reason: "That job id is not on this sample list.", field: "id" };
    }
    return { ok: true, demo: true, job: job };
  }

  /**
   * Highlight one sample job on the page.
   *
   * :param id: Job id.
   * :return: Updated state, or a refusal.
   */
  selectJob(id) {
    const job = JobsData.find(id);
    if (!job) {
      return { ok: false, reason: "That job id is not on this sample list.", field: "id" };
    }
    this.selectedId = id;
    this.version += 1;
    this.render();
    return this.getState();
  }

  /**
   * Draw the job list and the selected job.
   */
  render() {
    const list = document.querySelector("#job-list");
    if (list && list.childElementCount === 0) {
      for (const job of JobsData.list()) {
        const item = document.createElement("article");
        item.className = "job-card";
        item.id = `job-${job.id}`;
        const title = document.createElement("h3");
        title.textContent = job.title;
        const meta = document.createElement("p");
        meta.textContent = `${job.city} · ${job.work} · ${job.team}`;
        const summary = document.createElement("p");
        summary.textContent = job.summary;
        const button = document.createElement("button");
        button.type = "button";
        button.setAttribute("data-job-id", job.id);
        button.textContent = "Show this job";
        item.append(title, meta, summary, button);
        list.append(item);
      }
    }
    const detail = document.querySelector("#job-detail");
    if (!detail) {
      return;
    }
    const job = this.selectedId ? JobsData.find(this.selectedId) : null;
    if (!job) {
      detail.textContent = "Pick a sample job to see its requirements.";
      return;
    }
    detail.textContent = [
      job.title,
      `${job.city} · ${job.work}`,
      job.summary,
      `Requirements: ${job.requirements.join("; ")}`,
      `Nice to have: ${job.niceToHave.join("; ")}`,
    ].join("\n");
  }
}

if (typeof document !== "undefined") {
  App.start();
}
