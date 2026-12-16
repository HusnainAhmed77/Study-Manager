'use client';

import { createContext, useCallback, useContext, useEffect, useState, ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';

interface TourStep {
  page: string;
  selector?: string;
  title: string;
  body: string;
}

const TOUR_STORAGE_KEY = 'study-manager-tour-done';

const STEPS: TourStep[] = [
  {
    page: '/',
    selector: '[data-tour="dashboard-header"]',
    title: 'Welcome to Study Manager',
    body: 'This short tour shows how to plan study, finish tasks, and track progress. Use Next and Back to move through the steps.',
  },
  {
    page: '/',
    selector: '[data-tour="meter-card"]',
    title: 'Your study meter',
    body: 'This card shows how much of your study plan is done. The ring lights one segment for every 10%. It turns amber at the 80% goal.',
  },
  {
    page: '/',
    selector: '[data-tour="generate-plan"]',
    title: 'Generate a study plan',
    body: 'After you add exams, press this button. The app adds one task for each subject for every day until the exam date.',
  },
  {
    page: '/',
    selector: '[data-tour="today-tasks"]',
    title: "Today's tasks",
    body: 'Your tasks for today appear here. Press the circle to mark a task done. Overdue tasks show in their own group.',
  },
  {
    page: '/',
    selector: '[data-tour="upcoming-exams"]',
    title: 'Upcoming exams',
    body: 'See the days left for each exam. The label turns amber within 7 days and red within 3 days.',
  },
  {
    page: '/exams',
    selector: '[data-tour="exams-header"]',
    title: 'Manage your exams',
    body: 'This page lists your subjects with a countdown to each exam date. Past exams stay in a fold-out list.',
  },
  {
    page: '/exams',
    selector: '[data-tour="add-subject"]',
    title: 'Add a subject',
    body: 'Press "Add subject". Enter the subject name, the exam date, and a priority. You can edit or delete a subject at any time.',
  },
  {
    page: '/tasks',
    selector: '[data-tour="task-filters"]',
    title: 'Find your tasks',
    body: 'Filter the board by Today, This week, or All. You can also filter by subject or pick a date.',
  },
  {
    page: '/tasks',
    selector: '[data-tour="task-board"]',
    title: 'Move tasks across',
    body: 'Each task moves from To do, to In progress, to Done. Use Start, Done, or Reopen. Use the icon buttons to edit or delete.',
  },
  {
    page: '/tasks',
    selector: '[data-tour="add-task"]',
    title: 'Add your own task',
    body: 'Press "Add task" to create a task with your own title, subject, description, and date.',
  },
  {
    page: '/progress',
    selector: '[data-tour="progress-stats"]',
    title: 'Track your progress',
    body: 'See your plan progress, today\'s progress, and this week. The bars below show your last 7 days.',
  },
  {
    page: '/progress',
    selector: '[data-tour="progress-chart"]',
    title: 'Recent completions',
    body: 'The chart shows what you finished each day. The list on the right shows your five most recent completed tasks.',
  },
  {
    page: '/music',
    selector: '[data-tour="mood-grid"]',
    title: 'Study music',
    body: 'Pick a mood to see track ideas. Choose where to open them, then press Play.',
  },
  {
    page: '/',
    selector: '[data-tour="help-button"]',
    title: 'Open this tour again',
    body: 'Press this button in the top bar at any time to run the tour again. You are ready to start.',
  },
];

interface TourContextType {
  startTour: () => void;
}

const TourContext = createContext<TourContextType | undefined>(undefined);

export function useTour() {
  const context = useContext(TourContext);
  if (!context) {
    throw new Error('useTour must be used inside TourProvider');
  }
  return context;
}

interface Rect {
  top: number;
  left: number;
  width: number;
  height: number;
}

const GAP = 14;
const MARGIN = 12;
const ESTIMATED_POPUP_HEIGHT = 240;

export default function TourProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [rect, setRect] = useState<Rect | null>(null);
  // Keep the last box so the spotlight can fade out and glide without jumping.
  const [lastRect, setLastRect] = useState<Rect | null>(null);

  const finish = useCallback(() => {
    try {
      localStorage.setItem(TOUR_STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors; the tour still closes.
    }
    setOpen(false);
    setRect(null);
    setLastRect(null);
  }, []);

  const startTour = useCallback(() => {
    setStepIndex(0);
    setRect(null);
    setLastRect(null);
    setOpen(true);
  }, []);

  // Start the tour once for a first-time visitor who lands on the dashboard.
  useEffect(() => {
    if (pathname !== '/') return;
    let done = false;
    try {
      done = localStorage.getItem(TOUR_STORAGE_KEY) === '1';
    } catch {
      done = false;
    }
    if (done) return;
    // Showing the tour once on first visit is the intended sync step.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(true);
  }, [pathname]);

  const step = STEPS[stepIndex];

  // Go to the step's page, then find and track its target element.
  useEffect(() => {
    if (!open) return undefined;
    if (pathname !== step.page) {
      router.push(step.page);
      return undefined;
    }

    let cancelled = false;
    let tries = 0;
    let el: Element | null = null;
    let settleTimer: ReturnType<typeof setTimeout> | undefined;

    const update = () => {
      if (cancelled || !el) return;
      const r = el.getBoundingClientRect();
      const nextRect = { top: r.top, left: r.left, width: r.width, height: r.height };
      setLastRect(nextRect);
      setRect(nextRect);
    };

    const attachListeners = () => {
      window.addEventListener('scroll', update, true);
      window.addEventListener('resize', update);
    };

    const find = () => {
      if (cancelled) return;
      el = step.selector ? document.querySelector(step.selector) : null;
      if (el) {
        clearInterval(intervalId);
        const reduceMotion =
          typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const target = el;
        const r = target.getBoundingClientRect();
        const fullyVisible =
          r.top >= 0 && r.bottom <= window.innerHeight && r.left >= 0 && r.right <= window.innerWidth;
        if (fullyVisible || reduceMotion) {
          update();
          attachListeners();
        } else {
          target.scrollIntoView({ block: 'center', behavior: 'smooth' });
          settleTimer = setTimeout(() => {
            if (cancelled) return;
            update();
            attachListeners();
          }, 420);
        }
        return;
      }
      tries += 1;
      if (tries > 20) {
        clearInterval(intervalId);
        setRect(null);
      }
    };

    const intervalId = setInterval(find, 80);
    find();

    return () => {
      cancelled = true;
      clearInterval(intervalId);
      if (settleTimer) clearTimeout(settleTimer);
      window.removeEventListener('scroll', update, true);
      window.removeEventListener('resize', update);
    };
  }, [open, step, pathname, router]);

  const next = () => {
    if (stepIndex >= STEPS.length - 1) {
      finish();
    } else {
      setStepIndex(i => i + 1);
    }
  };

  const prev = () => {
    if (stepIndex === 0) return;
    setStepIndex(i => i - 1);
  };

  // Escape closes the tour, and arrow keys move between steps.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        finish();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        setStepIndex(i => (i >= STEPS.length - 1 ? i : i + 1));
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setStepIndex(i => (i === 0 ? i : i - 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, finish]);

  let popupTop = MARGIN;
  let popupLeft = MARGIN;
  let popupWidth = GAP * 2;

  if (typeof window !== 'undefined') {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    popupWidth = Math.min(360, vw - MARGIN * 2);
    if (rect) {
      const below = rect.top + rect.height + GAP;
      const fitsBelow = below + ESTIMATED_POPUP_HEIGHT <= vh - MARGIN;
      popupTop = fitsBelow
        ? below
        : Math.max(MARGIN, rect.top - GAP - ESTIMATED_POPUP_HEIGHT);
      popupLeft = Math.min(
        Math.max(rect.left + rect.width / 2 - popupWidth / 2, MARGIN),
        vw - popupWidth - MARGIN
      );
    } else {
      popupTop = Math.max(MARGIN, (vh - ESTIMATED_POPUP_HEIGHT) / 2);
      popupLeft = (vw - popupWidth) / 2;
    }
  }

  return (
    <TourContext.Provider value={{ startTour }}>
      {children}
      {open && (
        <>
          <div className={`tour-scrim ${rect ? '' : 'dim'}`} aria-hidden="true" />
          {(rect || lastRect) && (
            <div
              className={`tour-spotlight ${rect ? '' : 'hidden'}`}
              aria-hidden="true"
              style={{
                top: (rect ?? lastRect)!.top - 6,
                left: (rect ?? lastRect)!.left - 6,
                width: (rect ?? lastRect)!.width + 12,
                height: (rect ?? lastRect)!.height + 12,
              }}
            />
          )}
          <div
            className="tour-popup"
            role="dialog"
            aria-modal="true"
            aria-labelledby="tour-title"
            style={{ top: popupTop, left: popupLeft, width: popupWidth }}
          >
            <div key={stepIndex} className="tour-content">
              <p className="tour-step">
                Step {stepIndex + 1} of {STEPS.length}
              </p>
              <h2 id="tour-title" className="tour-title">
                {step.title}
              </h2>
              <p className="tour-body">{step.body}</p>
            </div>
            <div className="tour-footer">
              <button type="button" className="tour-skip" onClick={finish}>
                Skip tour
              </button>
              <div className="tour-nav">
                {stepIndex > 0 && (
                  <button type="button" className="btn btn-outline-secondary btn-sm" onClick={prev}>
                    Back
                  </button>
                )}
                <button type="button" className="btn btn-primary btn-sm" onClick={next}>
                  {stepIndex === STEPS.length - 1 ? 'Finish' : 'Next'}
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </TourContext.Provider>
  );
}
