<div align="center">

# ✈️ TripBuddy

### Autonomous AI Travel Planning Agent & Live Companion

<p align="center">
  <strong>Your intelligent travel copilot that builds hyper-personalized itineraries, audits budgets against reality, resolves group conflicts, and adapts on the fly when plans change.</strong>
</p>

[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-6.1-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Express](https://img.shields.io/badge/Express-4.21-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Google Gemini](https://img.shields.io/badge/Google_Gemini-2.5_Flash-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)
[![Google Maps](https://img.shields.io/badge/Google_Maps-Platform-4285F4?style=for-the-badge&logo=googlemaps&logoColor=white)](https://developers.google.com/maps)
[![Tavily](https://img.shields.io/badge/Tavily-Live_Search-4F46E5?style=for-the-badge&logo=search&logoColor=white)](https://tavily.com/)
[![Vercel Ready](https://img.shields.io/badge/Vercel-Deployment_Ready-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge)](LICENSE)

<br/>

[✨ Features](#-key-features) •
[🗺️ Cockpit Tour](#-interactive-cockpit-tour) •
[🏗️ Architecture](#-system-architecture) •
[🛠️ Tech Stack](#-tech-stack) •
[🚀 Getting Started](#-getting-started) •
[🔑 Configuration](#-environment-variables) •
[📡 API Reference](#-api-endpoints) •
[💬 Example Prompts](#-example-prompts) •
[🤝 Contributing](#-contributing)

<br/>

<img src="assets/demo.png" alt="TripBuddy Cockpit Screenshot" width="100%" style="border-radius: 12px; box-shadow: 0 12px 32px rgba(0,0,0,0.35); border: 1px solid rgba(255,255,255,0.1);" />

</div>

---

## 🌍 What is TripBuddy?

Planning a trip usually means juggling 20+ browser tabs: flight aggregators, hotel search engines, map pins, scattered food blogs, weather forecasts, and currency converters. Worse yet, once you arrive, traditional itineraries crumble the moment it rains or a venue is closed.

**TripBuddy** is a full-stack, autonomous AI travel agent designed from the ground up to solve both sides of travel: **pre-trip planning** and **on-the-ground live execution**.

Simply chat with TripBuddy in plain English:

> *"Plan a 5-day trip to Tokyo from San Francisco for two people. Budget is $3,500. We love ramen, hidden photography spots, retro anime stores, and prefer a moderate pace with no waking up before 9 AM."*

TripBuddy instantly parses your requirements, estimates market-accurate budgets, geocodes top attractions, plots interactive routes on Google Maps, and stays with you as a live pocket companion during the trip.

---

## 💡 Two Modes, One Seamless Experience

TripBuddy is split into two specialized workspaces designed for every phase of your journey:

```
┌────────────────────────────────────────────────────────────────────────┐
│                        TRIPBUDDY WORKSPACES                            │
├──────────────────────────────────┬─────────────────────────────────────┤
│      🎯 PLANNING MODE            │        🧭 LIVE COMPANION MODE       │
│                                  │                                     │
│  • Conversational Trip Creation  │  • Real-Time Weather Radar          │
│  • Constraint & Style Parsing    │  • One-Tap "Plan B" Indoor Swaps    │
│  • Interactive Route Mapping     │  • Contextual Nearby Suggestions    │
│  • Budget Reality Auditing       │  • "What Should We Do Right Now?"   │
│  • Group Consensus Engine        │  • Live Destination News & Alerts   │
│  • Offline & Printable Export    │  • Real-Time Expense Tracking       │
└──────────────────────────────────┴─────────────────────────────────────┘
```

---

## ✨ Key Features

### 🧠 1. Conversational Multi-Turn AI Agent
- Natural-dialogue trip planning powered by **Google Gemini 2.5 Flash** (with fallback & multi-model support via **OpenRouter**).
- Incrementally updates and refines your trip workspace: change duration, switch destinations, add stops, or tweak pace simply by talking.
- Extracts traveler count, budget ceilings, wake-up times, transit preferences, and special interests automatically.

### 🗺️ 2. Dynamic Itinerary & Interactive Maps
- **Deep Google Maps Platform Integration** via `@vis.gl/react-google-maps` with smooth fallback to **OpenStreetMap / Nominatim**.
- Rich visual markers, day-by-day route navigation, indoor/outdoor tags, cost estimates, and neighborhood context.
- Drag-and-drop or reorder stops, mark activities as completed or swapped, and customize stop notes.

### 🌤️ 3. Live Companion & One-Tap "Plan B"
- Integrated live weather forecasts powered by **Open-Meteo** (temperature, precipitation probability, weather codes, and severe disruption alerts).
- **One-Tap Plan B**: If sudden rain, closures, or fatigue disrupt an outdoor activity, TripBuddy generates smart indoor alternatives (museums, covered markets, indoor cafes) that preserve your schedule.
- **Contextual Nearby Radar**: Tell TripBuddy where you are standing and how many hours you have free to get curated micro-itineraries on the fly.

### 💰 4. Budget Reality Check & Group Expense Splitter
- **Ground-Truth Cost Auditing**: Compares user budget expectations against real-world destination cost data across flights, accommodation, dining, activities, and transit.
- Assigns a reality verdict (`Realistic`, `Tight`, or `Underestimated`) with concrete cost-saving swap suggestions.
- **Integrated Group Expense Tracker**: Log shared expenses in any local currency and automatically compute settled balances (who owes whom) across travelers.

### 🤝 5. Group Decision & Consensus Engine
- Solves group travel friction without arguments.
- Enter group members with their individual budgets, pacing tolerances (`relaxed`, `moderate`, `packed`), must-see wishlist, and dealbreakers/vetoes.
- The AI synthesizes a fair group consensus that respects everyone's budget ceilings and ensures every member gets their must-have experiences.

### 💎 6. Local Hidden Gems & "Surprise Me!" Pitch
- Uncovers authentic, off-the-beaten-path neighborhood spots backed by real-time web search via **Tavily**.
- **Surprise Me Generator**: Enter an origin, budget, and travel vibe to receive three creative, tailor-made trip concepts with cost breakdowns.

### 📄 7. Printable Offline View
- Generates a beautifully formatted, printer-ready trip dossier with daily timetables, venue addresses, expense budgets, emergency notes, and packing checklists.

---

## 🗺️ Interactive Cockpit Tour

| Cockpit Tab | Description | Key Capabilities |
| :--- | :--- | :--- |
| 📅 **Itinerary** | Complete day-by-day plan paired with interactive maps | Interactive Google Map pins, indoor/outdoor tags, stop reordering, completion tracking |
| ⚡ **Live Companion** | Your on-the-ground pocket travel assistant | Live weather forecast, 1-click Plan B weather swaps, "What to do right now" recommendations, local news feed |
| 💵 **Budget & Reality** | Market-grounded financial planner & group splitter | Budget sanity check, cost category audits, automated saving swaps, multi-currency group expense ledger |
| 👥 **Group Decisions** | Conflict resolution engine for group trips | Member profile setup, budget alignment, pace balancing, veto management, consensus synthesis |
| 🔮 **Discover & Gems** | Local secrets & inspiration engine | Real-time Tavily-powered hidden gems, insider tips, "Surprise Me" destination roulette |
| 🖨️ **Print & Export** | Clean export view for offline travel | Print stylesheet, formatted daily schedule, packing lists, offline addresses |

---

## 🏗️ System Architecture

```
                                  USER BROWSER / CLIENT
                 ┌──────────────────────────────────────────────────────┐
                 │                   React 19 + Vite                    │
                 │    Tailwind CSS v4  •  Lucide Icons  •  Recharts     │
                 │            @vis.gl/react-google-maps                 │
                 └──────────────────────────┬───────────────────────────┘
                                            │ REST / JSON
                                            ▼
                                   EXPRESS API BACKEND
                 ┌──────────────────────────────────────────────────────┐
                 │                server.ts (Node.js / tsx)             │
                 │           Vercel Serverless Function Bridge          │
                 │                 src/lib/apiApp.ts                    │
                 └──────────────────────────┬───────────────────────────┘
                                            │
                                            ▼
                                  AGENT ENGINE CORE
                 ┌──────────────────────────────────────────────────────┐
                 │               src/lib/agentEngine.ts                 │
                 │                                                      │
                 │  • Conversational Turn Orchestration                 │
                 │  • Structured Trip Patch Generator                   │
                 │  • Cost Reality Check & Saving Swaps                 │
                 │  • Group Consensus Synthesizer                       │
                 │  • Plan B & Weather Adaptation Engine                │
                 │  • Live Proximity Suggestion Radar                   │
                 │  • Local Gems Scout & Area News Feed                 │
                 └──────┬──────────────┬──────────────┬──────────────┬──┘
                        │              │              │              │
                        ▼              ▼              ▼              ▼
                 ┌─────────────┐┌─────────────┐┌─────────────┐┌─────────────┐
                 │Google Gemini││ OpenRouter  ││Tavily Search││ Open-Meteo  │
                 │  2.5 Flash  ││Multi-Model  ││ Live Ground ││Free Weather │
                 │ @google/    ││  Gateway    ││ Web Search  ││  Forecast   │
                 │    genai    ││             ││   & News    ││   Engine    │
                 └─────────────┘└─────────────┘└─────────────┘└─────────────┘
```

---

## 🛠️ Tech Stack

### Core Frameworks & UI
| Technology | Role | Details |
| :--- | :--- | :--- |
| **React 19** | Frontend Framework | Latest React architecture with concurrent features |
| **TypeScript 5.7** | Type System | End-to-end typed state, API contracts, and schema validation |
| **Tailwind CSS v4** | Styling | Modern, high-performance CSS engine with custom dark theme |
| **Vite 6.1** | Build Tool & Dev Server | Instant HMR development and optimized production bundling |
| **Express 4.21** | Backend API Server | Lightweight API layer bridging frontend and agent services |
| **Lucide React** | Icons | Crisp, modern iconography throughout the cockpit |
| **Recharts** | Data Visualization | Expense breakdown charts and budget proportion graphs |

### AI, Grounding & External APIs
| Service | Integration | Purpose |
| :--- | :--- | :--- |
| **Google Gemini API** | `@google/genai` | Primary high-speed reasoning (Gemini 2.5 Flash) |
| **OpenRouter** | REST API | Multi-model fallback gateway (Claude, GPT-4o, DeepSeek) |
| **Google Maps Platform** | `@vis.gl/react-google-maps` | Interactive maps, geocoding, markers, and routing |
| **Tavily AI Search** | REST API | Real-time web search for current attractions, news & venues |
| **Open-Meteo** | Open REST API | Free global weather forecasts, precipitation, and conditions |
| **OpenStreetMap / Nominatim**| REST API | Resilient geocoding fallback for location coordinates |

---

## 📁 Project Structure

```text
trip-buddy/
├── api/                          # Vercel serverless function entry points
│   ├── plan/
│   │   └── stream.ts             # SSE streaming trip planner endpoint
│   ├── index.ts                  # Vercel serverless Express app bridge
│   ├── plan.ts                   # Direct plan endpoint
│   └── status.ts                 # Healthcheck & API status endpoint
├── assets/
│   └── demo.png                  # Application screenshot
├── src/
│   ├── components/               # React UI components & cockpit views
│   │   ├── BudgetRealityPanel.tsx# Budget auditor & group expense splitter
│   │   ├── ChatPane.tsx          # Multi-turn conversational AI interface
│   │   ├── DiscoverPanel.tsx     # Hidden gems & Surprise Me pitch generator
│   │   ├── ExpenseBreakdown.tsx  # Interactive expense visualization
│   │   ├── GoogleMapView.tsx     # Google Maps integration with custom pins
│   │   ├── GroupDecisionPanel.tsx# Group consensus & conflict resolver
│   │   ├── ItineraryMapPanel.tsx # Combined day timeline and map split-view
│   │   ├── LiveCompanionPanel.tsx# Live weather, Plan B swaps & nearby radar
│   │   ├── MarkdownRenderer.tsx  # Rich markdown rendering with GFM support
│   │   ├── MockMap.tsx           # Resilient SVG fallback map view
│   │   ├── PlanCard.tsx          # Stop card with edit/swap/complete controls
│   │   ├── PrintableTripView.tsx # Printable offline trip dossier
│   │   ├── ProgressIndicator.tsx # Animated agent reasoning states
│   │   ├── Sidebar.tsx           # Workspace manager & model selector
│   │   └── TripProgressBar.tsx   # Trip completion & pace metrics bar
│   ├── lib/
│   │   ├── agentEngine.ts        # AI orchestration, prompts & heuristic fallbacks
│   │   ├── apiApp.ts             # Express router mounting all /api endpoints
│   │   ├── providers.ts          # Gemini, OpenRouter, Tavily & Weather clients
│   │   └── storage.ts            # LocalStorage persistence & currency utilities
│   ├── App.tsx                   # Main application controller & state coordinator
│   ├── index.css                 # Tailwind CSS v4 styling rules
│   ├── main.tsx                  # React DOM entry point
│   └── types.ts                  # TypeScript definitions for the entire system
├── index.html                    # Single-page application HTML template
├── metadata.json                 # Project capabilities & metadata
├── package.json                  # Dependencies & execution scripts
├── server.ts                     # Full-stack Node.js server with Vite middleware
├── tsconfig.json                 # TypeScript compiler configuration
├── vercel.json                   # Vercel deployment rewrites & build configuration
└── vite.config.ts                # Vite configuration with Tailwind CSS plugin
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have one of the following installed:
- **Node.js**: `18.0.0` or higher
- **npm**, **bun**, or **pnpm**
- A **Google Gemini API Key** ([Get one from Google AI Studio](https://aistudio.google.com/))

### 1. Clone the Repository

```bash
git clone https://github.com/aryan6002261/trip-buddy.git
cd trip-buddy
```

### 2. Install Dependencies

Using **npm**:
```bash
npm install
```

Or using **bun**:
```bash
bun install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

*(Or create `.env` manually)*:

```env
# Primary AI Provider (Recommended)
GEMINI_API_KEY=your_gemini_api_key_here

# Real-Time Web Grounding & News (Recommended)
TAVILY_API_KEY=your_tavily_api_key_here

# Interactive Map Platform (Optional - has OpenStreetMap fallback)
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_key_here

# Multi-Model AI Gateway (Optional fallback)
OPENROUTER_API_KEY=your_openrouter_api_key_here

# Server Port (Default: 3000)
PORT=3000
```

> [!TIP]
> **Zero-Config Fallback**: If no Google Maps key is supplied, TripBuddy automatically falls back to an interactive OpenStreetMap/Nominatim coordinate resolver and SVG fallback map so you can run the app immediately.

### 4. Run the Development Server

```bash
npm run dev
```

TripBuddy will start at **http://localhost:3000**. Open it in your browser and start planning!

---

## 🔑 Environment Variables

| Variable | Required | Description | Where to get |
| :--- | :---: | :--- | :--- |
| `GEMINI_API_KEY` | **Yes** | Powers primary trip generation, reasoning, and Plan B adaptation | [Google AI Studio](https://aistudio.google.com/) |
| `TAVILY_API_KEY` | Recommended | Enables real-time web research, current attractions, and local news radar | [Tavily AI](https://tavily.com/) |
| `VITE_GOOGLE_MAPS_API_KEY` | Optional | Powers interactive Google Maps with custom markers and street view | [Google Cloud Console](https://console.cloud.google.com/) |
| `OPENROUTER_API_KEY` | Optional | Allows selecting alternative models (GPT-4o, Claude 3.5, DeepSeek) | [OpenRouter](https://openrouter.ai/) |
| `PORT` | Optional | Port for the local Express server (defaults to `3000`) | Local config |

---

## 📦 NPM Scripts

| Script | Command | Purpose |
| :--- | :--- | :--- |
| `npm run dev` | `tsx server.ts` | Runs the full-stack server with Vite HMR middleware |
| `npm run build` | `vite build` | Compiles the production frontend bundle into `dist/` |
| `npm run start` | `NODE_ENV=production tsx server.ts` | Runs the production Node.js Express server |
| `npm run lint` | `tsc --noEmit` | Performs TypeScript static type checking |

---

## 📡 API Endpoints

TripBuddy includes an integrated Express API router mounted under `/api`:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/status` | Checks connection health for Gemini, OpenRouter, Tavily, and Maps |
| `GET` | `/api/maps-key` | Securely serves the Google Maps API key to the frontend |
| `POST` | `/api/chat` | Main conversational agent turn; returns AI message and `TripPatch` |
| `POST` | `/api/weather` | Fetches live weather snapshot and 7-day forecast via Open-Meteo |
| `POST` | `/api/weather/adapt` | Generates weather-adapted advice and rain-sensitive recommendations |
| `POST` | `/api/plan-b` | Generates 1-click indoor alternatives for a disrupted activity |
| `POST` | `/api/live/suggest` | Proximity radar: suggests activities based on location, time, and mood |
| `POST` | `/api/news` | Real-time area news brief and local advisories via Tavily Search |
| `POST` | `/api/budget/reality-check` | Audits destination budget feasibility and provides cost-saving swaps |
| `POST` | `/api/group/synthesize` | Resolves multi-member travel constraints into group consensus |
| `POST` | `/api/discover/gems` | Discovers curated hidden gems and insider local tips |
| `POST` | `/api/discover/surprise` | Generates unexpected, creative trip concepts based on vibe |

---

## 💬 Example Prompts

TripBuddy understands rich natural-language requests without requiring rigid forms. Try these:

* 🍣 **Food & Culture Explorer:**
  > *"Plan a 7-day trip to Osaka and Kyoto starting from Tokyo. Our budget is $2,800. We want to prioritize street food markets, historic temples, and quiet evening neighborhood walks. Keep morning starts relaxed after 9:30 AM."*

* 🏔️ **Adventure & Nature:**
  > *"Plan an active 4-day weekend in Banff for 2 people with a $1,200 budget. We love hiking, scenic viewpoints, and cozy cafes, but prefer avoiding extreme tourist traps."*

* 🏖️ **Balanced Group Getaway:**
  > *"We are a group of 4 traveling to Lisbon for 5 days with a total budget of €3,000. Two of us want historical walking tours, one wants to surf, and one wants to relax in wine bars. Help us find a balanced itinerary."*

* 🌧️ **Live Adaptation on the Ground:**
  > *"We are in Rome near the Colosseum and it just started downpouring. What are 3 great indoor spots or covered markets we can walk to right now for the next 2 hours?"*

---

## 🚢 Deployment

### Deploying to Vercel (Recommended)

TripBuddy is pre-configured with a root `vercel.json` and serverless API bridges in `/api`:

1. Push your code to GitHub.
2. Import the repository into [Vercel](https://vercel.com/).
3. In Project Settings → Environment Variables, add:
   - `GEMINI_API_KEY`
   - `TAVILY_API_KEY`
   - `VITE_GOOGLE_MAPS_API_KEY`
4. Click **Deploy**. Vercel will automatically build the Vite frontend and route `/api/*` requests through the serverless function handler.

### Deploying to Docker / VPS

You can run TripBuddy as a standard Node.js service:

```bash
# Build the production assets
npm run build

# Start the production server
NODE_ENV=production npm start
```

---

## 🗺 Roadmap

- [x] Multi-turn conversational planning with Gemini 2.5 Flash
- [x] Interactive Google Maps with dynamic pin clustering
- [x] Live Open-Meteo weather radar & 1-tap "Plan B" swaps
- [x] Budget reality auditor & multi-currency group expense splitter
- [x] Group consensus conflict resolution engine
- [x] Tavily-grounded local hidden gems & live news radar
- [x] Printable offline trip dossier
- [ ] Direct live flight search & price tracking API integration
- [ ] Direct hotel availability & instant booking links
- [ ] Calendar sync (.ics export for Google Calendar & Apple Calendar)
- [ ] Multi-city rail route optimization
- [ ] Native mobile companion app (PWA / React Native)

---

## 🤝 Contributing

Contributions, feedback, and feature requests are very welcome!

1. **Fork** the repository
2. **Create a branch** for your feature:
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit** your changes:
   ```bash
   git commit -m "feat: add amazing new capability"
   ```
4. **Push** to your branch:
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

<div align="center">
  <sub>Built with ❤️ for travelers everywhere. Powered by Google Gemini & modern web technologies.</sub>
</div>
