/**
 * Sample job listings for Sample Employer Jobs.
 *
 * These roles are made up for this demo. They are not real openings.
 * The page and the action bridge both read this file, so a partner site
 * sees the same public facts as a visitor.
 */
export class JobsData {
  /**
   * Public sample listings. Each id is stable so actions can name a job.
   */
  static JOBS = [
    {
      id: "frontend-dev",
      title: "Frontend Developer",
      team: "Product",
      city: "Lahore",
      work: "Hybrid",
      summary: "Build clear web pages for a sample hiring demo. Work with HTML, CSS and JavaScript.",
      requirements: [
        "HTML, CSS and JavaScript",
        "Can explain a past project in simple words",
        "Comfortable reading a job ad and matching skills to it",
      ],
      niceToHave: ["Git", "Basic accessibility"],
    },
    {
      id: "support-specialist",
      title: "Customer Support Specialist",
      team: "Support",
      city: "Karachi",
      work: "On site",
      summary: "Answer customer questions by chat and email. Keep notes that a teammate can follow.",
      requirements: [
        "Clear written English",
        "Patient with people who are stuck",
        "Can follow a short checklist",
      ],
      niceToHave: ["Urdu", "Help desk tools"],
    },
    {
      id: "data-analyst",
      title: "Junior Data Analyst",
      team: "Insights",
      city: "Islamabad",
      work: "Remote in Pakistan",
      summary: "Clean sample tables, write short findings, and share a chart a manager can read.",
      requirements: [
        "Spreadsheets",
        "SQL basics",
        "Can explain a number without jargon",
      ],
      niceToHave: ["Python", "Charts"],
    },
    {
      id: "qa-tester",
      title: "QA Tester",
      team: "Quality",
      city: "Remote",
      work: "Remote",
      summary: "Try a sample web app, write down what broke, and retest after a fix.",
      requirements: [
        "Careful testing notes",
        "Can follow a test list",
        "Basic web knowledge",
      ],
      niceToHave: ["Browser developer tools"],
    },
  ];

  /**
   * Return a copy of every sample job.
   *
   * :return: The sample listings.
   */
  static list() {
    return JobsData.JOBS.map((job) => ({ ...job, requirements: [...job.requirements], niceToHave: [...job.niceToHave] }));
  }

  /**
   * Return the ids of every sample job.
   *
   * :return: Job ids.
   */
  static ids() {
    return JobsData.JOBS.map((job) => job.id);
  }

  /**
   * Find one sample job by id.
   *
   * :param id: A job id from the list.
   * :return: A copy of the job, or null when the id is unknown.
   */
  static find(id) {
    const job = JobsData.JOBS.find((item) => item.id === id);
    if (!job) {
      return null;
    }
    return { ...job, requirements: [...job.requirements], niceToHave: [...job.niceToHave] };
  }
}
