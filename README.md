<h1 align="center">
  <br>
  GitRefine
  <br>
</h1>

<h4 align="center">A sleek GitHub profile analyser that gives you a deep-dive into any GitHub user's activity, repositories, and language breakdown.</h4>

<p align="center">
  <a href="https://github-profile-analyser-bice.vercel.app/">
    <img src="https://img.shields.io/badge/Live%20Demo-Vercel-black?style=for-the-badge&logo=vercel" alt="Live Demo">
  </a>
  <a href="https://github.com/5h-am/Github_Profile_Analyser">
    <img src="https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github" alt="GitHub">
  </a>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react" alt="React">
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite" alt="Vite">
</p>

<p align="center">
  <a href="#features">Features</a> •
  <a href="#tech-stack">Tech Stack</a> •
  <a href="#getting-started">Getting Started</a> •
  <a href="#project-structure">Project Structure</a> •
  <a href="#environment-variables">Environment Variables</a>
</p>

---

## Overview

**GitRefine** is a web application that lets you explore any GitHub user's profile in depth. Enter a GitHub username and instantly get a structured breakdown of their profile info, repositories, and contribution analytics — all pulled live from the GitHub REST and GraphQL APIs.

🔗 **Live App:** [github-profile-analyser-bice.vercel.app](https://github-profile-analyser-bice.vercel.app/)

---

## Features

### 🧑 Profile Overview
- Avatar, name, bio, and GitHub link
- Location, company, and email (when public)
- Account creation date
- Hireable status indicator
- Follower, following, and public repo counts

### 📁 Repositories
- Lists the 20 most recently updated repositories
- Shows name, description, primary language, and last updated date
- Click any repository card to expand detailed info including:
  - Stars, forks, and pull request counts
  - Created & last updated dates
  - Direct link to the repository on GitHub

### 📊 Analytics
Powered by **Recharts**, three interactive charts give you a visual breakdown:

| Chart | Description |
|---|---|
| **Contributions By Week** | Line chart showing commit activity over the past year |
| **Commits Per Repo** | Horizontal bar chart ranking repositories by commit count |
| **Language Analysis** | Pie chart showing language distribution across all public repos |

---

## Tech Stack

| Technology | Purpose |
|---|---|
| [React 19](https://react.dev/) | UI framework |
| [Vite 8](https://vitejs.dev/) | Build tool & dev server |
| [React Router v7](https://reactrouter.com/) | Client-side routing with data loaders |
| [Recharts](https://recharts.org/) | Interactive chart components |
| [Tailwind CSS v4](https://tailwindcss.com/) | Utility-first styling |
| [GitHub REST API](https://docs.github.com/en/rest) | Profile and user validation |
| [GitHub GraphQL API](https://docs.github.com/en/graphql) | Repository and contribution data |

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- A GitHub Personal Access Token with `read:user` and `repo` scopes

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/5h-am/Github_Profile_Analyser.git
   cd Github_Profile_Analyser
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env` file in the root of the project (see [Environment Variables](#environment-variables)).

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. Open your browser and visit `http://localhost:5173`

---

## Environment Variables

Create a `.env` file at the project root with your GitHub token:

```env
GITHUB_ACCESS_TOKEN=your_github_personal_access_token
```

> **Note:** Your GitHub Personal Access Token requires the `read:user` and `repo` scopes to access public user data, repositories, and contribution stats. You can generate one at [github.com/settings/tokens](https://github.com/settings/tokens).
>
> All GitHub API requests are made server-side via Vercel Serverless Functions located in `/api`. The access token is read securely via `process.env.GITHUB_ACCESS_TOKEN` and is never exposed to the client bundle.

---

## Project Structure

```
api/                         # Vercel Serverless Functions (server-side GitHub API proxy)
├── user.js                  # Fetches sanitized user profile
├── repos.js                 # Fetches sanitized repository list
└── analytics.js             # Fetches & aggregates contribution and language data

src/
├── App.jsx                  # Root component with route definitions
├── main.jsx                 # React entry point
├── loader.js                # Data loaders calling /api endpoints
├── landing.jsx              # Landing page (search UI)
│
├── overview/
│   ├── overview.jsx         # Profile overview page
│   └── overview.css
│
├── repositories/
│   ├── repositories.jsx     # Repository listing + detail panel
│   └── repositories.css
│
├── analysis/
│   ├── analysis.jsx         # Analytics page with charts
│   └── analysis.css
│
├── topbarFooter/
│   └── topbarFooter.jsx     # Shared layout (top nav + footer)
│
└── assets/                  # SVG icons and static assets
```

### Routing

| Path | Component | Description |
|---|---|---|
| `/` | `Landing` | Search page |
| `/:userName` | `Overview` | Profile summary |
| `/:userName/repos` | `Repos` | Repository list |
| `/:userName/analytics` | `AnalysisPage` | Contribution & language charts |

---

## Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run preview   # Preview production build locally
npm run lint      # Run ESLint
```

---

## Deployment

This project is deployed on **Vercel**. To deploy your own instance:

1. Push the repository to GitHub
2. Import the project into [Vercel](https://vercel.com/)
3. Add `GITHUB_ACCESS_TOKEN` in the Vercel project settings (**Settings** > **Environment Variables**)
4. Deploy!

---

## License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">Built with ❤️ by <a href="https://github.com/5h-am">Sham</a></p>
