/* =====================================================================
   HOMEWORK CONFIG & EDITABLE TEXT
   ---------------------------------------------------------------------
   All template text, layout defaults, notes, and feedback settings live
   here. Your questions list is kept separately in `homework-questions.js`
   so you can swap assignments cleanly without touching these settings.

   Note: Uses `window.HOMEWORK_CONFIG` so it works directly on `file:///`.
   ===================================================================== */

window.HOMEWORK_CONFIG = {
  // Browser tab title & worksheet title
  pageTitle: "IPA Homework — Compact 2-Column Generator",
  title: "IPA Practice Homework",

  // Default export options
  showAnswerKey: false,     // true = append Teacher Answer Key page
  defaultPattern: "lines",  // "lines" | "dots" | "blank"

  // Upper note / intention box (shown at the top of Page 1 below the header)
  introNote: {
    enabled: true,
    label: "Goal / Note",
    text: "Practice reading and writing English sounds using IPA. Transcribe each word into /IPA/ in Part 1, and decode each /IPA/ transcription back into its English spelling in Part 2.",
    badge: "British (RP)", // optional short pill on the right (set "" to hide)
  },

  // All editable labels & text across the PDF pages
  labels: {
    name: "Name:",
    date: "Date:",
    runningBadge: "Homework",
    answerKeyBadge: "Answer Key",
    answerKeyHeaderNote: "Teacher Reference Only",
    answerKeyBanner: "Note: Uncheck Answer Key before exporting the student copy to OneDrive.",
    continuedTag: "(cont.)",
    footerStudent: "Open directly in OneDrive on iPad · Tap Done to sync",
    footerAnswerKeyPrefix: "Teacher Answer Key",
    pageCounter: "Page {page} of {total}", // {page} & {total} are replaced automatically
  },

  // Section header settings keyed by section `type`
  sectionTypes: {
    to_ipa: {
      tagPrefix: "Part",
      title: "Transcribe to IPA",
      hint: "Word → /IPA/",
      showSlashes: true,
    },
    to_word: {
      tagPrefix: "Part",
      title: "Convert to Word",
      hint: "/IPA/ → Word",
      showSlashes: false,
    },
  },

  // Teacher Feedback & Review card (shown at the bottom of the last student page)
  feedback: {
    enabled: true,
    title: "Teacher Feedback & Review",
    statuses: ["Complete", "Needs Revision", "Reviewed"],
    lines: 3, // number of ruled writing lines
    totalScoreLabel: "Total Score:",
    dateCheckedLabel: "Date Checked:",
    teacherLabel: "Teacher:",
  },

  // Bottom Note / OneDrive sync reminder strip
  syncNote: {
    enabled: true,
    lead: "Before closing:",
    text: "Tap Done in OneDrive on your iPad so your writing saves & syncs back.",
    checks: ["All attempted", "Synced"],
  },

  // Screen-only toolbar & modal editor labels (hidden in PDF)
  ui: {
    toolbarTitle: "IPA Homework (Compact 2-Col)",
    editButton: "Edit Questions",
    reloadButton: "Reload Files",
    patternLines: "Lines",
    patternDots: "Dots",
    patternBlank: "Blank",
    answerKeyToggle: "Answer Key",
    savePdfButton: "Save as PDF (A4)",
    modalTitle: "Edit Worksheet Title & Questions Array",
    modalTitleLabel: "Homework Title",
    modalNoteLabel: "Upper Goal / Note",
    modalInputLabel: "Questions Array (homework-questions.js format, JSON)",
    modalHelp: 'Format: array of section objects, each with "type" ("to_ipa" or "to_word") and "questions" ([{ "prompt": "...", "answer": "..." }]). Edits here are temporary until you paste them back into homework-questions.js.',
    copyButton: "Copy JSON",
    copiedButton: "Copied!",
    cancelButton: "Cancel",
    generateButton: "Generate",
    missingConfigError: "Could not load homework-config.js. Make sure homework-config.js is in the same folder as homework-template.html.",
    missingQuestionsError: "Could not load homework-questions.js. Make sure homework-questions.js is in the same folder as homework-template.html.",
    countSummary: "{questions} question{s} · {pages} page{ps}",
  },
};
