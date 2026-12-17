# Libella

The public home of **Libella**, an Android money app for people who run a business and a home with the same money.
The app's source is private; this repository holds its website and takes bug reports and ideas.

- **Website:** https://nickprotop.github.io/libella-public/ (GitHub Pages, from `docs/`)
- **User guide:** https://nickprotop.github.io/libella-public/guide
- **Privacy policy:** https://nickprotop.github.io/libella-public/privacy
- **Report a problem:** [open a bug report](https://github.com/nickprotop/libella-public/issues/new?template=bug_report.md)
- **Suggest an idea:** [open a feature request](https://github.com/nickprotop/libella-public/issues/new?template=feature_request.md)

## The site

Plain HTML and CSS, no build step and nothing loaded from other sites. `docs/assets/site.css` is TaskRhythm's
stylesheet (the same Metronome palette and the same two fonts as the app); `docs/assets/libella.css` adds Libella's
few lines. Links are relative, so the site works under `/libella-public/` and on its own domain alike; only
`docs/404.html` names the `/libella-public/` path. The screenshots in `docs/assets/shots/` are taken from the app's
debug store demo (made-up names, no real data).
