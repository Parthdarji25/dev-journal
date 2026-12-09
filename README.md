# parth.notes

A personal learning site: notes, roadmaps, mind maps, interview questions, cheat sheets and resources, grouped by track. It is a static Next.js site. All content lives in `/content` as files in this repository, and a built-in admin panel (`/admin`) edits those files by committing to GitHub.

Built with Next.js (static export), TypeScript, Tailwind CSS, zod, Shiki, Pagefind, Markmap, CodeMirror, Vitest and Playwright.

## Setup

Requires Node 22 or newer and pnpm (the version is pinned in `package.json`).

```bash
pnpm install
cp .env.example .env.local   # then fill in the values below
pnpm dev                     # http://localhost:3000
```

Run `git pull` before you start work: notes added from the admin panel arrive as commits on GitHub.

## Environment variables

| Variable                       | Purpose                                                         |
| ------------------------------ | --------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`         | Public URL of the site, used for canonical URLs and the sitemap |
| `NEXT_PUBLIC_SITE_NAME`        | Name shown in the header and page titles                        |
| `NEXT_PUBLIC_GITHUB_OWNER`     | GitHub user or organisation that owns this repository           |
| `NEXT_PUBLIC_GITHUB_REPO`      | Repository name                                                 |
| `NEXT_PUBLIC_GITHUB_BRANCH`    | Branch the admin commits to (default `main`)                    |
| `NEXT_PUBLIC_ARTIFACTS_ORIGIN` | Origin of the second site that serves uploaded HTML files       |

These are public values. Never put a token in an `.env` file or commit one.

## Scripts

| Command                                                           | What it does                                                                                                       |
| ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `pnpm dev`                                                        | Development server                                                                                                 |
| `pnpm build`                                                      | Static build into `out/`, then the Pagefind search index                                                           |
| `pnpm build:artifacts`                                            | Copies `content/**/*.html` into `artifacts-out/` for the artifacts site                                            |
| `pnpm start`                                                      | Serves `out/` locally                                                                                              |
| `pnpm lint`, `pnpm typecheck`, `pnpm format`, `pnpm format:check` | Code quality                                                                                                       |
| `pnpm validate`                                                   | Checks all content against the schemas and checks internal links                                                   |
| `pnpm check-links`                                                | Only the internal link check                                                                                       |
| `pnpm check-budgets`                                              | Size budgets per page (run after `pnpm build`)                                                                     |
| `pnpm test`                                                       | Unit tests (Vitest)                                                                                                |
| `pnpm e2e`                                                        | Builds and runs Playwright twice: with test fixtures and with empty content. Pass `fixtures` or `empty` to run one |
| `pnpm lighthouse`                                                 | Lighthouse on fixtures, on demand (not part of CI)                                                                 |

Playwright needs a browser: run `pnpm exec playwright install chromium`, or set `PW_CHANNEL=chrome` to use your installed Chrome.

## Content formats

Everything is in `/content`. File names are lowercase kebab-case with no number prefixes. Order lives in `_course.json` or front matter. Images go in an `assets/` folder next to the files that use them.

```text
content/
  _meta/tracks.json, sections.json
  learning-notes/<track>/<course>/_course.json + chapter files
  learning-directory/<track>/<slug>.md
  roadmaps/<track>.md
  mind-maps/<track>/<slug>.md or .html
  interview-questions/<track>/<slug>.md
  cheat-sheets/<track>/<slug>.md or .html
  resources/<track>.md
```

| Item               | Format                                                                                                                                                                                                        |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Tracks             | `_meta/tracks.json`: slug, name, shortName, description, order, colours. Add a track here and create its folders; no code change                                                                              |
| Course             | `_course.json`: title, description, `order` (chapter file names), `html` (title, description, tags per HTML chapter)                                                                                          |
| Chapter            | Markdown with front matter: `title`, optional `description`, `tags`, `type` (`note`, `problem` or `case-study`)                                                                                               |
| Problem            | Adds `difficulty`, `companies`, `topic`. Body sections: Problem, Approach, Solution, Complexity (`Time:` and `Space:` lines)                                                                                  |
| Case study         | Every H2 section becomes one step                                                                                                                                                                             |
| Directory topic    | One file per topic, listed A to Z on `/learning-directory` with its track. Front matter `title`, `summary` (one line: what it is), `resources` (list of `title` and `url`); the body is the short explanation |
| Roadmap            | One file per track: an ordered list of `**Step title** - description`                                                                                                                                         |
| Mind map           | `# root`, `##` branches, list items as leaves                                                                                                                                                                 |
| Interview question | Front matter `question`, `difficulty`, `companies`, `tags`; the body is the answer                                                                                                                            |
| Cheat sheet        | H2 groups, each with a `Code` and `What it does` table                                                                                                                                                        |
| Resources          | List items: `[Title](url) - type: docs/course/video/book - note`                                                                                                                                              |

Markdown callouts use `> [!TIP]`, `> [!NOTE]` and `> [!WARNING]`. Raw HTML inside markdown is not rendered. Test fixtures live only in `tests/fixtures`.

## Admin panel

Open `/admin`. Sign in with a fine-grained personal access token that is limited to this repository, with Contents (read and write), Metadata (read), Commit statuses (read) and Deployments (read), and an expiry date. The token is kept in your browser only and is never sent anywhere except `api.github.com`. Every change is one atomic commit.

## Deploy

The site uses two Vercel projects from the same repository.

**1. Main site**

- Import the repository. Framework: Next.js. Build command: `pnpm build`. Output directory: `out`.
- Set the environment variables above.
- `vercel.json` sets the security headers and caching.

**2. Artifacts site** (serves uploaded HTML files from a separate origin)

- Import the same repository as a second project and set its **root directory** to `artifacts-site`. Its own `vercel.json` provides the install, build and output settings.
- Set `NEXT_PUBLIC_ARTIFACTS_ORIGIN` on the main site to this project's URL.
- The main site's `vercel.json` contains this URL in `frame-src` and in a host rule. If your artifacts URL differs, update both places.

Every push to `main` (including admin commits) redeploys both projects.

## CI

- `.github/workflows/ci.yml` runs on every push and pull request: install, lint, format check, typecheck, content validation (with the link check), unit tests, build with Pagefind, size budgets (100 KB of our own gzipped JavaScript and 150 KB of gzipped HTML per page) and the Playwright suites.
- `.github/workflows/mirror.yml` copies all branches and tags nightly and on every push to `main` to another remote. Add the remote URL as the repository secret `MIRROR_REMOTE_URL`. When the secret is not set, the workflow skips itself cleanly.
