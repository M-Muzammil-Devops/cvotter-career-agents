// Shared reads for other agent sites. Sample job facts are public on the page.
import { JobsData } from "../jobs-data.js";

class BridgeActions {
  static CALLERS = [
    "https://career.cvotter.com",
  ];

  static registerActions(actions) {
    actions.register(BridgeActions.listJobsAction());
    actions.register(BridgeActions.jobDetailsAction());
  }

  static listJobsAction() {
    return {
      name: "list_open_jobs",
      description: "List the sample jobs on this site: id, title, city, work type and summary. These are demo listings, not real openings. Call it before answering which roles this site shows.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.CALLERS,
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => ({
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
      }),
    };
  }

  static jobDetailsAction() {
    return {
      name: "get_job_details",
      description: "Read one sample job by id from website_list_open_jobs. Returns requirements and nice-to-have skills, or ok false with a reason.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.CALLERS,
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["id"],
        properties: {
          id: { type: "string", enum: JobsData.ids(), description: "Sample job id from the list." },
        },
      },
      execute: (args) => {
        const job = JobsData.find(args.id);
        if (!job) {
          return { ok: false, reason: "That job id is not on this sample list.", field: "id" };
        }
        return { ok: true, demo: true, job: job };
      },
    };
  }
}

export const registerActions = BridgeActions.registerActions;
