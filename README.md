# Study Manager

A personal study planner for exam preparation. It runs fully in the browser with Next.js and keeps your data in `localStorage`. There is no backend and no account to create.

Study Manager helps you add exam subjects, generate a daily study plan from your exam dates, move tasks across a Kanban board, and see your progress. It also includes a study music helper, Bright and Night themes, and an interactive guided tour.

## Features

- **Dashboard** — see today's tasks, overdue tasks, upcoming exam days, and a live study meter card.
- **Exams** — add subjects with an exam date and priority. Upcoming exams are sorted by date, with a countdown and a fold-out list for past exams. Deleting a subject also deletes its tasks and tells you how many will be removed.
- **Study plan generator** — adds one task for each subject for every day from today through the exam date, including both ends. Past exams are skipped. Days that already have a task for a subject are not added again.
- **Tasks board** — three columns: To do, In progress, and Done. Move tasks with Start, Done, and Reopen. Add, edit, and delete tasks in a dialog. Filter by Today, This week, All, subject, or a single date. Overdue tasks show in their own group.
- **Progress page** — three stat cards (plan, today, this week), a 7-day bar chart, and up to five recent completions.
- **Study meter card** — a live illustration with a 10-segment ring and a meter bar. The ring lights one segment for every 10% of tasks done. It turns amber at the 80% goal and shows a goal notice.
- **Study music** — pick a mood (Focused, Stressed, Tired, Motivated) to see track ideas. Choose Spotify, YouTube Music, or SoundCloud, then press Play to search for the track in that app. Your music app choice is saved.
- **Bright and Night themes** — a switch in the top bar saves your choice. On first visit, the app follows your system setting. Both themes cover all pages, dialogs, forms, and buttons.
- **Guided tour** — a 14-step interactive tour with highlighted targets and popups across all pages. It starts once on the first dashboard visit. Press the `?` button in the top bar to run it again. Use Next, Back, Skip tour, or the arrow keys. Escape closes it.
- **Backup and restore** — export your subjects and tasks to a JSON file from the footer, and import a valid backup file back.
- **Responsive layout** — works on desktop and mobile, with a collapsible navigation menu and tabbed task columns on small screens.
- **Accessible controls** — keyboard focus rings, labelled icon buttons, 44px touch targets, live status messages, and support for reduced motion.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **UI:** React 19, TypeScript 5
- **Styling:** Bootstrap 5.3 grid/utilities and custom CSS with design tokens in `src/app/globals.css`
- **State:** React Context (`src/context/AppContext.tsx`) and browser `localStorage`
- **Package manager:** npm

There is no database, API route, or server-side storage.

## Getting Started

### Prerequisites

- Node.js 20.9 or newer
- npm

### Installation

```bash
git clone https://github.com/HusnainAhmed77/Study-Manager.git
cd Study-Manager
npm install
```

### Run in development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser.

### Production build

```bash
npm run build
npm start
```

### Checks

```bash
npm run lint
npx tsc --noEmit
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint |

## How to Use the App

1. **Add exams.** Open **Exams** and press **Add subject**. Enter the subject name, exam date, and priority.
2. **Generate a plan.** On **Dashboard** or **Tasks**, press **Generate plan**. One task is added per subject per day until each exam date.
3. **Finish tasks.** On **Dashboard**, press the circle next to a task to mark it done. On **Tasks**, move cards across the board with Start, Done, and Reopen.
4. **Check progress.** Open **Progress** to see your plan, today, the last 7 days, and recent completions.
5. **Add music.** Open **Music**, pick a mood, choose your music app, and press Play on a track.
6. **Back up data.** Use **Export data** and **Import data** in the footer. Keep the JSON file safe if you clear your browser data.

The first time you visit the dashboard, the guided tour starts. You can replay it any time with the `?` button in the top bar.

## Pages

| Page | Path | What it does |
| --- | --- | --- |
| Dashboard | `/` | Today's tasks, overdue tasks, study meter, upcoming exams, and Generate plan |
| Exams | `/exams` | Subject cards with countdowns, priority labels, and past exams |
| Tasks | `/tasks` | Kanban board with quick filters, subject filter, date filter, and task dialog |
| Progress | `/progress` | Stat cards, 7-day chart, and recent completions |
| Music | `/music` | Mood picker and track suggestions that open in a music app |

## Study Plan Logic

The generator in `AppContext.generateStudyPlan()` works like this:

- It reads today's local date and creates a task for each subject for every day from today to the exam date, inclusive.
- Subjects whose exam date is in the past are skipped.
- A task is skipped if a task for the same subject and date already exists.
- New tasks start in the `todo` column with the title `Study <subject name>`.
- The function returns how many tasks were added. The page then shows a short notice, for example "12 tasks added." or "Your plan is already up to date."

Dates use the local time zone, not UTC. Date strings use the `YYYY-MM-DD` format.

Two "week" ideas are used on purpose:

- **Progress page "This week"** means the last 7 days ending today.
- **Tasks page "This week" filter** means the Monday to Sunday week that contains today.

## Data Storage

All data stays in your browser. Nothing is sent to a server.

| `localStorage` key | Contents |
| --- | --- |
| `study-manager-subjects` | Array of subjects |
| `study-manager-tasks` | Array of tasks |
| `study-manager-music-platform` | Saved music app (`spotify`, `youtube`, or `soundcloud`) |
| `study-manager-theme` | Saved theme (`light` or `dark`) |
| `study-manager-tour-done` | Set after the guided tour is finished or skipped |

### Export and import

- **Export data** downloads `study-manager-data.json` with two arrays: `subjects` and `tasks`.
- **Import data** reads a JSON file, checks that every subject and task has the required fields, then replaces the current data. A bad file shows "Could not import this file." and your data stays as it was.

## Design System

The interface uses a small set of design tokens defined in `src/app/globals.css`.

- **Bright theme:** off-white ground `#f7f7f5`, white cards, teal accent `#1daf9c`, strong teal `#136e62`, amber warning `#e5a23a`.
- **Night theme:** dark ground `#171717`, raised cards `#1f1f1f`, bright teal accent `#3fdec9`, amber warning `#f0b04a`.
- **Shape:** 24px rounded cards, 12px rounded buttons, 44px minimum button height.
- **Type:** 15px base text with a 24px line height. Page titles are 28px.
- **States:** hover, active, disabled, and focus states are defined for every button style. Theme colors are set through Bootstrap button variables so no default blue or black state appears.

The active theme is stored on the `<html>` element as `data-theme="light"` or `data-theme="dark"`. A small script in `src/app/layout.tsx` sets it before the page paints, so the theme does not flash on load.

## Guided Tour

The tour lives in `src/components/TourProvider.tsx`.

- Steps are defined in one `STEPS` array. Each step has a page, an optional `data-tour` selector, a title, and a body text.
- When a step opens, the provider goes to the step's page, finds the target, scrolls it into view, and tracks its box on scroll and resize.
- The highlight box and popup move with a 420ms ease. Step text fades in.
- If a target does not exist yet (for example **Generate plan** when you have no subjects), the popup shows in the center of the screen.
- The first visit starts the tour only on the dashboard. Finishing or skipping sets `study-manager-tour-done`.
- Replay it with the `?` button in the navbar.

To add a step, add an entry to `STEPS` and put a matching `data-tour="name"` attribute on the element.

## Project Structure

```text
Study-Manager/
├── public/
├── src/
│   ├── app/
│   │   ├── exams/page.tsx        # Exam subjects page
│   │   ├── music/page.tsx        # Study music page
│   │   ├── progress/page.tsx     # Progress analytics page
│   │   ├── tasks/page.tsx        # Kanban tasks board
│   │   ├── globals.css           # Design tokens, components, tour, responsive rules
│   │   ├── layout.tsx            # Root layout, theme script, metadata
│   │   └── page.tsx              # Dashboard route
│   ├── components/
│   │   ├── ClientLayout.tsx      # App shell, loading state, footer export/import
│   │   ├── Dashboard.tsx         # Dashboard content
│   │   ├── Modal.tsx             # Native <dialog> modal
│   │   ├── Navbar.tsx            # Top navigation, theme switch, tutorial button
│   │   ├── StudyMeterCard.tsx    # Animated study meter card
│   │   ├── ThemeToggle.tsx       # Bright / Night switch
│   │   └── TourProvider.tsx      # Guided tour steps, overlay, and popup
│   ├── context/
│   │   └── AppContext.tsx        # Subjects, tasks, plan generation, import/export
│   ├── types/
│   │   └── index.ts              # Types and mood options
│   └── utils/
│       ├── date.ts               # Local date helpers
│       └── tasks.ts              # Subject name lookup
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Notes and Limitations

- Data is stored only in this browser. Clearing site data deletes your subjects, tasks, theme, and tour status unless you exported a backup.
- There is no login, cloud sync, or multi-device support.
- The music page opens search links on external sites. Study Manager does not host or play audio.
- The app has no automated test suite. Changes are checked with ESLint, TypeScript, and a production build.

## Contributing

Contributions are welcome. Open an issue describing the bug or idea first, then send a pull request with a short summary of the change and the checks you ran.

## License

No license is specified in this repository. Ask the repository owner before you reuse or redistribute the code.
