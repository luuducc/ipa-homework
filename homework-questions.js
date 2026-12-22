/* =====================================================================
   HOMEWORK QUESTIONS INPUT
   ---------------------------------------------------------------------
   Edit or replace this array for each new assignment, then refresh
   `homework-template.html` and click "Save as PDF (A4)".

   Supported types:
     - "to_ipa"  : Word -> /IPA/ (adds / / slashes in the write box)
     - "to_word" : /IPA/ -> Word (plain baseline write box)
   ===================================================================== */
console.log('hihi')
window.HOMEWORK_QUESTIONS = [
  {
    type: "to_ipa",
    questions: [
      { prompt: "book",    answer: "/bʊk/" },
      { prompt: "thought", answer: "/θɔːt/" },
      { prompt: "measure", answer: "/ˈmeʒə/" },
      { prompt: "knight",  answer: "/naɪt/" },
      { prompt: "singing", answer: "/ˈsɪŋɪŋ/" },
      { prompt: "teacher", answer: "/ˈtiːtʃə/" },
      { prompt: "brother", answer: "/ˈbrʌðə/" },
      { prompt: "water",   answer: "/ˈwɔːtə/" },
      { prompt: "friend",  answer: "/frend/" },
      { prompt: "school",  answer: "/skuːl/" },
    ],
  },
  {
    type: "to_word",
    questions: [
      { prompt: "/bʊk/",        answer: "book" },
      { prompt: "/ˈbɪznɪs/",    answer: "business" },
      { prompt: "/ˈaɪlənd/",    answer: "island" },
      { prompt: "/ˈwenzdeɪ/",   answer: "Wednesday" },
      { prompt: "/ˈtʃɒklət/",   answer: "chocolate" },
      { prompt: "/kəmˈpjuːtə/", answer: "computer" },
      { prompt: "/ˈnɒlɪdʒ/",    answer: "knowledge" },
      { prompt: "/ˈlɪsn/",      answer: "listen" },
      { prompt: "/ˈmɔːnɪŋ/",    answer: "morning" },
      { prompt: "/ˈkwestʃən/",  answer: "question" },
    ],
  },
];
