# Aygyt Academy

The Aygyt Academy web site, in English, Russian and Turkmen. It is plain HTML, CSS and JavaScript with no build step, and GitHub Pages serves it as it is.

| File | What it holds |
| --- | --- |
| `index.html` | The page and all English text |
| `translations.js` | Russian (`ru`) and Turkmen (`tk`) text |
| `style.css` | Design. The colors are at the top, under `:root` |
| `script.js` | Languages, event countdown, mobile menu and contact form |
| `images/` | Logo and photos. `logo.svg` is the small, sharp version of `logo.png` |
| `fonts/` | Wix Madefor, served from this site (SIL Open Font License) |

## Change a text

Edit the English in `index.html`. Its `data-i18n="..."` name is the key to change in both parts of `translations.js`.

## Add an event

1. In `index.html`, copy one `<article class="event">` in the events section.
2. Give its texts new `data-i18n` names and add them to `translations.js`.
3. When the date is known, set `data-start` and `data-end` (`YYYY-MM-DD`). To show the days left, include `<span class="countdown" hidden></span>`.

## Link to one language

Add `?lang=ru`, `?lang=tk` or `?lang=en` to the address.

## Contact form

Messages go through [FormSubmit](https://formsubmit.co) to the address in the form's `action` in `index.html`.
