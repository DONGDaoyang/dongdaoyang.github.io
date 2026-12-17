# Personal homepage

The personal homepage is published at <https://dongdaoyang.github.io/>.

## Editing

- `_pages/about.md`: research homepage with a metal metamaterial printing animation, research questions, and selected publications.
- `_data/personal_news.yml`: News below the print demonstration. Put current work first without a month, followed by dated items in descending order. Use `month: "YYYY-MM"` for dated entries and Markdown for links.
- `_data/personal_awards.json`: homepage Awards section immediately after Selected papers. Each result has its own entry with the placement, prediction task, team, event and official results link. Keep team members in the order shown in the official results.
- `_pages/profile.md`: redirect from the old `/about/` address to the research homepage.
- `_pages/publications.md` and `_data/personal_publications.json`: publications, ordered by year. Set `selected: true` to feature a paper on the homepage.
- `_pages/projects.md`: research software and resources.
- `assets/css/personal-home.css`: site-specific presentation; no theme layouts or includes are overridden.

The local personal-site directory is `dongdaoyang.github.io`. Check `git remote -v` before publishing.

## Publication scope

The site lists journal articles from the HKUST period from 2025 onward and the first-author Opt-IS manuscript submitted in 2026. Use `kind: "submitted"` for that manuscript until publication. The listing shows the title, authors, submission status and year. Preprints and publications from the Southeast University period remain excluded.

## Project scope

Show only software personally developed or maintained by Daoyang Dong. Coauthorship of a paper does not imply authorship of its code. The Software page links to [RSHub](https://rshub-am.github.io/) below the Opt-IS figures as an external resource for open datasets and validation benchmarks.

## Sources

Personal content was checked on 6 November 2026 against:

- [Archived personal biography](archive/personal-bio.md): degree completion years and the February 2025 CMSL Lab start date.
- [HKUST group profile](https://cetxue.people.ust.hk/team-members): affiliation, education, fellowship, and institutional email.
- [NIST AM-Bench results](https://www.nist.gov/ambench/am-bench-2025-challenge-submissions-and-awards) and [HKUST award record](https://researchportal.hkust.edu.hk/en/prizes/am-bench-2025-challenge/): team members, challenge identifiers, and placements.
- [Xie et al. in npj Computational Materials](https://doi.org/10.1038/s41524-026-02328-y) lists the authors of the disordered metamaterials paper.
- [ORCID](https://orcid.org/0009-0002-8854-9964): research identifier, cross-checked against the public name and publication record.
- Crossref's DOI records: journal publication titles, complete author lists, volumes, article numbers, and publication years. Use the `url` field of each publication to inspect its source. Publication years follow the journal issue year where available.
- [Opt-IS](https://github.com/CMSL-HKUST/Opt-IS): project description and the repository contribution history for DONGDaoyang.

The animation in `assets/js/personal-printer.js` uses a projected unit-cell pattern from a planar specimen with a square central region and two solid end tabs. The script stores a small pixel mask, so the website does not need the original mesh.

The [mechanical metamaterial paper](https://doi.org/10.1016/j.ijmecsci.2026.111832) provides context for the geometry. The print starts halfway through the build. The raccoon’s visor focuses a beam on each printed layer. Cooling and springback are schematic, with the deflection exaggerated to bounce a table tennis ball into the path of the raccoon’s tail. They do not reproduce the paper’s fabrication process or measurements.

At 1× flight speed the highlighted band spans 45–70% power. Both limits scale with speed within the slider’s bounds. These illustrative values apply only to the animation. Adjusting either slider affects the remaining scan. Earlier passes keep their shape through cooling and release. Replay starts a fresh build from the intact lower half.

Below the band, missing struts connect adjacent openings. Above it, sparks fly from the melt pool and metal drips into the cells, narrowing or closing them. Flight speed changes the scan time while cooling, release and the tail swing keep their own timing.

The Software page links the Opt-IS title to its source repository and shows two static AM-Bench 2018-1 cantilever figures from the RSHub archive, `results-cover.png` and `warpage.png` in `assets/img/cases/cantilever/`. The personal portrait is excluded from the Jekyll build.

The pixel raccoon in `assets/js/personal-raccoon.js` flies above the print on Research, tosses a table tennis ball on Publications and types at a laptop on Software. Clicking the raccoon puts it to sleep or wakes it. Reduced-motion mode uses static poses and print stages.

For publications and awards, a color portrait with the visor down marks Daoyang Dong as the first name in the author or team list. A grayscale portrait with the visor up marks other positions. The team order and the competition placement are independent.

Jekyll renders one gold star on the cowboy hat for every record in `_data/personal_publications.json` with Daoyang Dong listed first, including submitted manuscripts. Awards and the homepage selection flag do not affect the count.

The Research navbar and the site favicon use the front-facing pixel cowboy in `assets/img/personal/dd.svg`. Publications uses `dd-player.svg` and Software uses `dd-keyboard.svg` in the same directory. The name in the navbar and homepage heading uses `assets/fonts/personal/DaoyangPixel.ttf`, a custom pixel font limited to the letters in “Daoyang Dong”.

DM Sans is self-hosted from the [Google Fonts repository](https://github.com/google/fonts), under `ofl/dmsans`. Its SIL Open Font License file is retained beside the font in `assets/fonts/personal/`. No Google Fonts network request is needed.

CV files, unpublished papers, and unverified profile links are omitted.
