/*
 * Translations & quotes shown on https://lithexf.github.io/translations/
 *
 * Drop plain-text .txt files into `translations/texts/` and list them below,
 * then commit & push to main. Loaded .txt files are cached automatically in
 * browser memory + sessionStorage so reopening them is instant.
 */
window.LITHEXF_TRANSLATIONS = [
  {
    id: 'mushoku-tensei-redundancy-vol4-afterword',
    title: 'Mushoku Tensei: Redundancy Vol. 4 — Afterword',
    kind: 'Afterword · JP -> EN',
    date: '2026-11-25',
    source: 'Rifujin na Magonote — Mushoku Tensei: Redundancy Vol. 4 (Final Volume)',
    quote:
      '"One of the themes of Mushoku Tensei is \'There is no single correct answer in life.\' Life is a continuous series of choices, and people live by constantly making choices."',
    note:
      'English translation of Rifujin na Magonote-sensei\'s closing afterword for the final volume of Redundancy, reflecting on writing Lucy\'s story and concluding Rudeus\'s journey after 12 years.',
    file: 'texts/mushoku-tensei-redundancy-vol4-afterword.txt',
    originalPostUrl: 'https://x.com/ogblynz/status/2125267844531449926',
    pageImages: [
      {
        label: 'Page 1',
        src: 'images/mushoku-tensei-redundancy-vol4-afterword/page-1.jpg'
      },
      {
        label: 'Page 2',
        src: 'images/mushoku-tensei-redundancy-vol4-afterword/page-2.jpg'
      },
      {
        label: 'Page 3',
        src: 'images/mushoku-tensei-redundancy-vol4-afterword/page-3.jpg'
      }
    ],
    linkLabel: 'Read Afterword'
  }

  /*
   * Template for adding another translation later:
   *
   * ,{
   *   id: 'short-url-slug',
   *   title: 'Title of Work or Chapter',
   *   kind: 'Light Novel · JP -> EN',
   *   date: '2026-12',
   *   source: 'Original author / series name',
   *   quote: 'Optional short highlighted quote shown on the card.',
   *   note: 'Short context or translator note.',
   *   file: 'texts/example.txt',
   *   originalPostUrl: 'https://x.com/ogblynz/status/...',
   *   linkLabel: 'Read'
   * }
   */
];
