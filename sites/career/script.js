/**
 * CVotter Career Agents page.
 *
 * The visitor pastes a CV and a job ad. The page can score a simple word
 * overlap, fill a draft CV, and download that draft after the visitor agrees.
 * The assistant calls the same methods as the buttons.
 */

const MAX_TEXT = 8000;

/**
 * Keep a short, safe copy of visitor text.
 *
 * :param value: Raw text from a field or an action.
 * :param field: Field name used in a refusal.
 * :return: Trimmed text, or a refusal object.
 */
function readText(value, field) {
  const text = String(value ?? "").replace(/\r\n/g, "\n").trim();
  if (!text) {
    return { ok: false, reason: `Please add ${field} first.`, field: field };
  }
  if (text.length > MAX_TEXT) {
    return { ok: false, reason: `${field} is too long. Keep it under ${MAX_TEXT} characters.`, field: field };
  }
  return { ok: true, text: text };
}

/**
 * Split text into lowercase words of three or more letters.
 *
 * :param text: CV or job-ad text.
 * :return: Unique words.
 */
function wordsOf(text) {
  const found = String(text || "").toLowerCase().match(/[a-z][a-z0-9+#.]{2,}/g) || [];
  return [...new Set(found)];
}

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
    App.page = new CareerPage();
    App.page.bind();
    App.page.render();
    return App.page;
  }
}

/**
 * Holds the CV, job ad, match result and draft for this tab.
 */
class CareerPage {
  constructor() {
    // Start with the sample texts so a visitor can try the page at once.
    // The Stage 1 check also needs a draft already on the page, so the
    // download action can ask before it runs.
    this.cv = CareerPage.SAMPLE_CV;
    this.jobAd = CareerPage.SAMPLE_JOB;
    this.match = null;
    this.draft = "";
    this.saved = null;
    this.version = 0;
    this.status = "";
    this.scoreMatch();
    this.fillDraft();
    this.version = 0;
  }

  /**
   * Wire the page buttons and fields to the same methods the assistant uses.
   */
  bind() {
    document.querySelector("#save-cv")?.addEventListener("click", () => {
      const result = this.setCv(document.querySelector("#cv-text").value);
      this.showStatus(result.ok ? "CV saved on this page." : result.reason);
    });
    document.querySelector("#save-job")?.addEventListener("click", () => {
      const result = this.setJobAd(document.querySelector("#job-text").value);
      this.showStatus(result.ok ? "Job ad saved on this page." : result.reason);
    });
    document.querySelector("#score-match")?.addEventListener("click", () => {
      const result = this.scoreMatch();
      this.showStatus(result.ok ? "Match score updated." : result.reason);
    });
    document.querySelector("#fill-draft")?.addEventListener("click", () => {
      const result = this.fillDraft();
      this.showStatus(result.ok ? "Draft CV filled in." : result.reason);
    });
    document.querySelector("#save-draft")?.addEventListener("click", () => {
      const check = this.checkSave({ expectedVersion: this.version });
      if (!check.ok) {
        this.showStatus(check.reason);
        return;
      }
      const agreed = window.confirm("Download this draft CV as a text file?");
      if (!agreed) {
        this.showStatus("Draft was not downloaded.");
        return;
      }
      const result = this.saveDraft({ expectedVersion: this.version });
      this.showStatus(result.ok ? "Draft downloaded." : result.reason);
    });
    document.querySelector("#sample-cv")?.addEventListener("click", () => {
      document.querySelector("#cv-text").value = CareerPage.SAMPLE_CV;
    });
    document.querySelector("#sample-job")?.addEventListener("click", () => {
      document.querySelector("#job-text").value = CareerPage.SAMPLE_JOB;
    });
  }

  /**
   * Return a fresh copy of the page state for the assistant.
   *
   * :return: Plain JSON state.
   */
  getState() {
    return {
      ok: true,
      version: this.version,
      cv: this.cv,
      jobAd: this.jobAd,
      match: this.match ? { ...this.match, matched: [...this.match.matched], missing: [...this.match.missing] } : null,
      draft: this.draft,
      saved: this.saved ? { ...this.saved } : null,
      pageFacts: {
        siteName: document.querySelector("#site-name")?.textContent.trim() || "CVotter Career Agents",
        jobsLink: document.querySelector("#jobs-link")?.href || "",
        jobsLinkText: document.querySelector("#jobs-link")?.textContent.trim() || "",
        privacyNote: document.querySelector("#privacy-note")?.textContent.trim() || "",
        scoreNote: document.querySelector("#score-note")?.textContent.trim() || "",
        cannotDo: document.querySelector("#cannot-do")?.textContent.trim() || "",
      },
    };
  }

  /**
   * Save CV text on the page.
   *
   * :param text: CV text from the visitor.
   * :return: Updated state, or a refusal.
   */
  setCv(text) {
    const read = readText(text, "a CV");
    if (!read.ok) {
      return read;
    }
    this.cv = read.text;
    this.match = null;
    this.bump();
    this.render();
    return this.getState();
  }

  /**
   * Save job-ad text on the page.
   *
   * :param text: Job ad text from the visitor.
   * :return: Updated state, or a refusal.
   */
  setJobAd(text) {
    const read = readText(text, "a job ad");
    if (!read.ok) {
      return read;
    }
    this.jobAd = read.text;
    this.match = null;
    this.bump();
    this.render();
    return this.getState();
  }

  /**
   * Score a simple word overlap between the saved CV and job ad.
   *
   * :return: Updated state with the match, or a refusal.
   */
  scoreMatch() {
    if (!this.cv) {
      return { ok: false, reason: "Save a CV first.", field: "cv" };
    }
    if (!this.jobAd) {
      return { ok: false, reason: "Save a job ad first.", field: "jobAd" };
    }
    const cvWords = wordsOf(this.cv);
    const jobWords = wordsOf(this.jobAd);
    const matched = jobWords.filter((word) => cvWords.includes(word)).slice(0, 24);
    const missing = jobWords.filter((word) => !cvWords.includes(word)).slice(0, 24);
    const score = jobWords.length ? Math.round((matched.length / jobWords.length) * 100) : 0;
    this.match = {
      score: score,
      matched: matched,
      missing: missing,
      note: "This is a simple word overlap on this page. It is not a hiring decision.",
    };
    this.bump();
    this.render();
    return this.getState();
  }

  /**
   * Fill a draft CV from the saved CV, job ad and match.
   *
   * :return: Updated state, or a refusal.
   */
  fillDraft() {
    if (!this.cv) {
      return { ok: false, reason: "Save a CV first.", field: "cv" };
    }
    if (!this.jobAd) {
      return { ok: false, reason: "Save a job ad first.", field: "jobAd" };
    }
    if (!this.match) {
      const scored = this.scoreMatch();
      if (!scored.ok) {
        return scored;
      }
    }
    const matched = this.match.matched.length ? this.match.matched.join(", ") : "none found";
    const missing = this.match.missing.length ? this.match.missing.join(", ") : "none found";
    this.draft = [
      "Draft CV tailored on CVotter Career Agents",
      "",
      "This draft stays on this page until you download it.",
      "",
      "Original CV",
      this.cv,
      "",
      "Job ad used",
      this.jobAd,
      "",
      `Word overlap score: ${this.match.score} out of 100`,
      `Words found in both: ${matched}`,
      `Words in the job ad that the CV does not use: ${missing}`,
      "",
      "Tip: add true facts from your own work for any missing skill you really have.",
    ].join("\n");
    this.bump();
    this.render();
    return this.getState();
  }

  /**
   * Read-only check used before the download dialog and before the download.
   *
   * :param args: expectedVersion from the page or the assistant.
   * :return: ok true, or a refusal.
   */
  checkSave(args) {
    if (!this.draft) {
      return { ok: false, reason: "Fill a draft CV first.", field: "draft" };
    }
    if (args?.expectedVersion !== this.version) {
      return { ok: false, reason: "The page changed. Read the page again, then ask to download.", field: "expectedVersion" };
    }
    return { ok: true, draftPreview: this.draft.slice(0, 280), version: this.version };
  }

  /**
   * Download the draft after the visitor confirms.
   *
   * :param args: expectedVersion.
   * :return: A receipt, or a refusal.
   */
  saveDraft(args) {
    const check = this.checkSave(args);
    if (!check.ok) {
      return check;
    }
    this.saved = {
      fileName: "cvotter-draft-cv.txt",
      version: this.version,
    };
    this.downloadDraft();
    this.bump();
    this.render();
    return {
      ok: true,
      fileName: this.saved.fileName,
      version: this.version,
    };
  }

  /**
   * Start a text download in the browser. Tests skip this when there is no document body download.
   */
  downloadDraft() {
    if (typeof document === "undefined" || typeof Blob === "undefined" || typeof URL === "undefined") {
      return;
    }
    const blob = new Blob([this.draft], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "cvotter-draft-cv.txt";
    document.body.append(link);
    link.click();
    link.remove();
  }

  /**
   * Raise the version after a change the download depends on.
   */
  bump() {
    this.version += 1;
  }

  /**
   * Show a short status line.
   *
   * :param text: Message for the visitor.
   */
  showStatus(text) {
    this.status = text;
    const line = document.querySelector("#page-status");
    if (line) {
      line.textContent = text;
    }
  }

  /**
   * Draw the current state on the page.
   */
  render() {
    const cvField = document.querySelector("#cv-text");
    const jobField = document.querySelector("#job-text");
    if (cvField && this.cv && cvField.value !== this.cv) {
      cvField.value = this.cv;
    }
    if (jobField && this.jobAd && jobField.value !== this.jobAd) {
      jobField.value = this.jobAd;
    }
    const matchBox = document.querySelector("#match-result");
    if (matchBox) {
      matchBox.textContent = this.match
        ? `Score ${this.match.score} / 100. Matched: ${this.match.matched.join(", ") || "none"}. Missing: ${this.match.missing.join(", ") || "none"}.`
        : "No match score yet.";
    }
    const draftBox = document.querySelector("#draft-preview");
    if (draftBox) {
      draftBox.textContent = this.draft || "No draft yet.";
    }
    const savedBox = document.querySelector("#saved-note");
    if (savedBox) {
      savedBox.textContent = this.saved ? `Last download: ${this.saved.fileName}` : "No download yet.";
    }
  }
}

CareerPage.SAMPLE_CV = [
  "Sample CV for the demo",
  "Amina Khan",
  "Frontend developer in Lahore.",
  "Skills: HTML, CSS, JavaScript, Git, clear writing.",
  "Project: built a small shop page with a cart and a contact form.",
].join("\n");

CareerPage.SAMPLE_JOB = [
  "Sample job ad for the demo",
  "Frontend Developer, hybrid in Lahore.",
  "Need HTML, CSS and JavaScript.",
  "Must explain a past project in simple words.",
  "Git is useful.",
].join("\n");

if (typeof document !== "undefined") {
  App.start();
}
