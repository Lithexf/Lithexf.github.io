Plain-text (.txt) translations folder
=====================================

Drop your UTF-8 .txt translation files, chapters, excerpts, or quotes into this folder:

    translations/texts/<filename>.txt

Then add an entry pointing to it in `translations/translations.js`:

    {
      title: 'My Translation Title',
      kind: 'Light Novel · JP -> EN',
      date: '2026-12',
      source: 'Original Series / Author',
      note: 'Short translator note or summary.',
      file: 'texts/<filename>.txt'
    }

Commit and push to `main` — the Translations page at
https://lithexf.github.io/translations/ will display the card, load and cache
the .txt file in the browser when clicked, and provide a clean reader view plus
a direct .txt download link.
