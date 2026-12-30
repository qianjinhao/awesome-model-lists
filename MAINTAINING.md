# Maintaining AI Collection Atlas

Start from the latest main branch. Review new work weekly. Search across languages for collections, galleries, showcases, templates, cookbooks, plugin directories and skill packs. Include recent models, overlooked releases, creative tools, 3D and world models. A repository name need not contain “awesome”.

Open the source and check at least two useful items. Prefer creator credits and reusable materials. Label reconstructions and distinguish recordings from playable demos. Avoid mirrors, single-product landing pages and obsolete instructions. Recheck temporary failures before removing a link. Keep historic work when examples still have value. Do not install third-party skills to assess a listing.

## Data

- Edit `assets/collections.json`. Keep numeric IDs stable, use the canonical owner and repository, specify the GitHub creation date in UTC and supply descriptions in English, Simplified Chinese, Japanese and Spanish, in that order. Use a primary task and applicable model families. Keep identifiers searchable. Avoid assigning generic tooling to a specific model release.
- Add confirmed announcements to `assets/releases.json` in descending date order. Each row contains the announcement date, label, primary URL and matching collection IDs. Do not substitute repository dates or guessed dates. Check `assets/compare.json` for live category links.
- Update the review date in `assets/config.json` with substantive changes. Translation strings live in `assets/strings.json`.
- Run `python3 build.py` using Python 3.9 or later. This rebuilds all four READMEs, the cover and the offline JavaScript data. Keep the generated files in the same commit. The site has no installation step.

## Checks

Open index.html or serve this directory locally. Check search, language, task, model, timeline, cleared filters and narrow screens. Verify all four Markdown directories include each collection. Publish through a normal fast-forward commit, then check the Pages deployment and compare the public data with the commit. Never force push. No automated social posting.
