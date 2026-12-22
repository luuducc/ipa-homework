# IPA Homework Generator — Compact 2-Column (A4 · iPad + OneDrive)

Generates clean, **2-column A4 worksheets** with an **upper Goal / Note box**, **Teacher Feedback & Review**, and **OneDrive sync reminder** — split cleanly into two separate JS input files.

## Files

- **`homework-questions.js`** — **Only the questions array** (`window.HOMEWORK_QUESTIONS`). Swap or edit this file per lesson without touching template settings.
- **`homework-config.js`** — **All other editable text & settings** (`window.HOMEWORK_CONFIG`):
  - `title`, `pageTitle`, `defaultPattern`, `showAnswerKey`
  - `introNote` (upper Goal / Note box on Page 1 — `enabled`, `label`, `text`, optional `badge`)
  - `labels` (`Name:`, `Date:`, headers, footers, Answer Key banner, page counter)
  - `sectionTypes` (titles, hints, and `showSlashes` toggle per section type)
  - `feedback` (`enabled`, title, status checkboxes, line count, bottom row labels)
  - `syncNote` (`enabled`, lead text, message, checklist labels)
  - `ui` (screen-only toolbar & modal editor labels)
- **`homework-template.html`** — Layout & PDF generator. Loads both JS files via `<script>` tags so it works directly when opened by double-click (`file:///`) with no server required.
- **`homework-template.pdf`** — Sample 1-page A4 PDF generated from the default 20-question set (10 `to_ipa` + 10 `to_word`).

## Questions Input Format (`homework-questions.js`)

```js
window.HOMEWORK_QUESTIONS = [
  {
    type: "to_ipa",
    questions: [
      { prompt: "book", answer: "/bʊk/" }
    ]
  },
  {
    type: "to_word",
    questions: [
      { prompt: "/bʊk/", answer: "book" }
    ]
  }
];
```

## Export & OneDrive Sync

1. Edit `homework-questions.js` (and `homework-config.js` when changing notes/labels), then open/refresh `homework-template.html` in Chrome or Edge.
2. Adjust **Lines / Dots / Blank** or toggle **Answer Key** if needed, then click **Save as PDF (A4)** *(keep **Background graphics** ON, **Headers and footers** OFF)*.
3. Put a renamed copy in your student's shared OneDrive folder (**Can edit** permission).
4. On iPad, have the student open the PDF **directly inside OneDrive**, write with Apple Pencil, and tap **Done** so it saves and syncs back to the same file.
