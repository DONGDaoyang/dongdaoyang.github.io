# Daoyang Dong — personal homepage

Academic homepage at **https://dongdaoyang.github.io/**, built with Jekyll and al-folio.

## Edit the site

| Content                        | File                               |
| ------------------------------ | ---------------------------------- |
| Research homepage              | `_pages/about.md`                  |
| Publications                   | `_data/personal_publications.json` |
| Publications page              | `_pages/publications.md`           |
| Research projects              | `_pages/projects.md`               |
| Pixel art and project previews | `assets/img/personal/`             |
| Interactive printer            | `assets/js/personal-printer.js`    |
| Page styling                   | `assets/css/personal-home.css`     |
| Site settings                  | `_config.yml`                      |

See [content sources and maintenance notes](docs/PERSONAL-SITE.md).

## Local preview

Run `npm run dev` with Docker Desktop running, then open **http://localhost:4002/**.

## Checks and publishing

Run `npm run lint:prettier`, `npm run lint:style-contract`, and `bundle exec jekyll build` from the repository root. As this is a user site at the root of `dongdaoyang.github.io`, its `baseurl` remains empty. Pushing `main` runs the deployment workflow, which builds the site and publishes the generated `gh-pages` branch.
