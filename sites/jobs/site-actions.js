// Registers Sample Employer Jobs operations with the agent runtime.
import { App } from "./script.js";

/**
 * Site actions for the sample jobs page.
 */
class SiteActions {
  static registerActions(actions) {
    actions.register(SiteActions.readStateAction());
    actions.register(SiteActions.listJobsAction());
    actions.register(SiteActions.jobDetailsAction());
    actions.register(SiteActions.selectJobAction());
  }

  static readStateAction() {
    return {
      name: "get_jobs_state",
      description: "Read the sample jobs, the selected job, the page version and page facts, including the career site link. Call it before answering about roles on this page, and again in each turn that needs it.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.getState(),
    };
  }

  static listJobsAction() {
    return {
      name: "list_open_jobs",
      description: "List the sample jobs on this site: id, title, city, work type and summary. These are demo listings, not real openings. Call it before answering which roles this site shows.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.listOpenJobs(),
    };
  }

  static jobDetailsAction() {
    return {
      name: "get_job_details",
      description: "Read one sample job by id from website_list_open_jobs or website_get_jobs_state. Returns requirements and nice-to-have skills, or ok false with a reason.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["id"],
        properties: {
          id: { type: "string", enum: App.catalogIds(), description: "Sample job id from the list." },
        },
      },
      execute: (args) => App.page.getJobDetails(args.id),
    };
  }

  static selectJobAction() {
    return {
      name: "select_job",
      description: "Call it only when the visitor asks to show a job on this page. Highlights that sample job. Returns the updated state, or ok false with a reason.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["id"],
        properties: {
          id: { type: "string", enum: App.catalogIds(), description: "Sample job id from the list." },
        },
      },
      execute: (args) => App.page.selectJob(args.id),
    };
  }
}

export const registerActions = SiteActions.registerActions;
