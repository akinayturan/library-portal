# Library Portal

Web administration portal for the Library application. It is a React 19 single-page application built with Vite and the `react-admin-base` component libraries, themed with [Tabler](https://tabler.io/), consuming the [library-backend](https://github.com/akinayturan/library-backend) REST API.

## Tech Stack

- **React 19** + **React Router 7**
- **Vite 8** with `@vitejs/plugin-react`
- **react-admin-base**, **react-admin-base-bootstrap**, **react-admin-base-tabler**, **react-admin-base-ckeditor**
- **Tabler** (`@tabler/core`) for the admin layout and light/dark themes
- **react-intl** for internationalization
- **CKEditor 5**, **Recharts**, **Prism**, **SweetAlert2**, **Bootstrap Icons**, **Font Awesome**

## Requirements

- Node.js `20.19+` or `22.12+` (required by Vite 8; tested with Node 26) — or Bun `1.4+`
- npm or Bun as the package manager

## Getting Started

Copy the sample environment file and adjust it if needed:

```bash
cp .env.sample .env
```

Install dependencies. With npm, use `--legacy-peer-deps` because `react-admin-base-ckeditor@0.3.2` declares a React 18 peer dependency while the portal runs React 19:

```bash
npm install --legacy-peer-deps
npm run dev
```

With Bun:

```bash
bun install
bun run dev
```

The development server runs at `http://localhost:4000`.

### Environment Variables

| Variable | Description | Example |
| --- | --- | --- |
| `VITE_ENDPOINT` | Base URL of the backend API | `http://localhost:5000/api` |
| `VITE_HOME_URL` | Public home URL of the application | `http://localhost:4000` |
| `VITE_PATHBASE` | Optional router base path | `/admin` |
| `VITE_NAME` / `VITE_ID` | Application identifiers used by the deployment workflow | `library` |

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server on port `4000` |
| `npm run build` | Production build with base path `/admin/`, output to `build/` |

## Project Structure

```text
src/
├── App.jsx                 # Root providers and layout composition
├── Router.tsx              # Application routes
├── MenuHeader.jsx          # Top navigation bar
├── MenuSidebar.jsx         # Sidebar navigation
├── Footer.jsx              # Page footer
├── components/             # Reusable inputs, editors, filters, and selectors
├── pages/                  # CRUD/admin screens per domain entity
└── providers/              # Auth, user, language, upload, and validator providers
```

## Pages

- Books (`/book`)
- Borrows (`/borrow`)
- Members (`/member`)
- Categories (`/category`)
- Barcodes (`/barcode`)
- Publishers (`/publisher`)
- Book Languages (`/book_language`)
- Languages & translations (`/language`)
- Mail Templates (`/mail-template`)
- Users (`/user`)
- Profile (`/profile`)

## Build and Deployment

```bash
npm run build
```

The production build is written to `build/` and is configured with the `/admin/` base path. Pushing a `v*` tag triggers the deployment workflow (`.github/workflows/deploy.yml`), which sets the production environment variables, installs with Bun, and deploys the built application.

Required repository secrets (Settings → Secrets and variables → Actions):

| Secret | Description |
| --- | --- |
| `DEPLOY_SSH_KEY` | Private SSH key authorized to run `deploy-app` on `y.robinsoft.org` |
| `DEPLOY_KNOWN_HOSTS` | `known_hosts` entries for `y.robinsoft.org` |

## Related Projects

- [library-backend](https://github.com/akinayturan/library-backend) — ASP.NET Core API used by this portal
