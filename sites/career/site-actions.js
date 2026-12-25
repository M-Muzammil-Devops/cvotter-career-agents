// Registers CVotter Career Agents operations with the agent runtime.
import { App } from "./script.js";

/**
 * Site actions for the career page. Each action wraps a method the buttons use.
 */
class SiteActions {
  /**
   * Register every site action with the runtime.
   *
   * :param actions: The runtime registry facade.
   */
  static registerActions(actions) {
    actions.register(SiteActions.readStateAction());
    actions.register(SiteActions.setCvAction());
    actions.register(SiteActions.setJobAdAction());
    actions.register(SiteActions.scoreMatchAction());
    actions.register(SiteActions.fillDraftAction());
    actions.register(SiteActions.saveDraftAction());
  }

  static readStateAction() {
    return {
      name: "get_career_state",
      description: "Read the saved CV, job ad, match score, draft, page version and page facts, including the Sample Employer Jobs link. Call it before answering about the CV, job ad, score or draft, and again in each turn that needs it.",
      effect: "read",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.getState(),
    };
  }

  static setCvAction() {
    return {
      name: "set_cv",
      description: "Call it only when the visitor asks to save CV text. Saves the CV on this page. Returns the updated state, or ok false with a reason.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["text"],
        properties: {
          text: { type: "string", minLength: 1, maxLength: 8000, description: "The CV text the visitor gave." },
        },
      },
      execute: (args) => App.page.setCv(args.text),
    };
  }

  static setJobAdAction() {
    return {
      name: "set_job_ad",
      description: "Call it only when the visitor asks to save a job ad. Saves the job ad on this page. Returns the updated state, or ok false with a reason.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["text"],
        properties: {
          text: { type: "string", minLength: 1, maxLength: 8000, description: "The job ad text the visitor gave." },
        },
      },
      execute: (args) => App.page.setJobAd(args.text),
    };
  }

  static scoreMatchAction() {
    return {
      name: "score_match",
      description: "Call it only when the visitor asks for a match. Scores a simple word overlap between the saved CV and job ad. This is not a hiring decision. Returns the updated state, or ok false with a reason.",
      effect: "write",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.scoreMatch(),
    };
  }

  static fillDraftAction() {
    return {
      name: "fill_cv_draft",
      description: "Call it only when the visitor asks for a draft CV. Fills a draft from the saved CV, job ad and match. Does not download anything. Returns the updated state, or ok false with a reason.",
      effect: "write",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.fillDraft(),
    };
  }

  static saveDraftAction() {
    return {
      name: "save_cv_draft",
      description: "Download the draft CV as a text file. First ask the visitor to fill a draft if none is saved. In the turn you call it, first call website_get_career_state and wait for its result: this needs its current version. The browser asks the visitor to confirm. The site refuses a stale expectedVersion.",
      effect: "irreversible",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["expectedVersion"],
        properties: {
          expectedVersion: {
            type: "integer",
            minimum: 0,
            description: "The latest version in this turn, from website_get_career_state or a later change.",
          },
        },
      },
      execute: (args) => App.page.saveDraft(args),
    };
  }
}

export const registerActions = SiteActions.registerActions;
