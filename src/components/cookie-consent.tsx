'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

const CONSENT_STORAGE_KEY = 'chronolens_cookie_consent_v1';
const OPEN_SETTINGS_EVENT = 'chronolens:open-cookie-settings';
const GOOGLE_TAG_MANAGER_ID = 'GTM-MSZZLH8P';

type ConsentChoice = {
  version: 1;
  analytics: boolean;
  savedAt: string;
};

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function loadSavedChoice(): ConsentChoice | null {
  try {
    const stored = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!stored) return null;

    const parsed = JSON.parse(stored) as Partial<ConsentChoice>;
    if (parsed.version !== 1 || typeof parsed.analytics !== 'boolean') return null;

    return {
      version: 1,
      analytics: parsed.analytics,
      savedAt: typeof parsed.savedAt === 'string' ? parsed.savedAt : '',
    };
  } catch {
    return null;
  }
}

function applyAnalyticsConsent(analytics: boolean): void {
  window.dataLayer = window.dataLayer || [];

  if (!window.gtag) {
    window.gtag = (...args: unknown[]) => {
      window.dataLayer?.push(args);
    };
    window.gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
  }

  window.gtag('consent', 'update', {
    analytics_storage: analytics ? 'granted' : 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });

  if (!analytics || document.getElementById('chronolens-google-tag-manager')) return;

  window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });

  const script = document.createElement('script');
  script.id = 'chronolens-google-tag-manager';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_MANAGER_ID}`;
  document.head.appendChild(script);
}

export function CookieConsent() {
  const [isReady, setIsReady] = useState(false);
  const [choice, setChoice] = useState<ConsentChoice | null>(null);
  const [analyticsPreference, setAnalyticsPreference] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    const savedChoice = loadSavedChoice();
    setChoice(savedChoice);
    setAnalyticsPreference(savedChoice?.analytics ?? false);
    setIsReady(true);

    const openSettings = () => {
      setAnalyticsPreference(loadSavedChoice()?.analytics ?? false);
      setSettingsOpen(true);
    };

    window.addEventListener(OPEN_SETTINGS_EVENT, openSettings);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, openSettings);
  }, []);

  useEffect(() => {
    if (isReady && choice) {
      applyAnalyticsConsent(choice.analytics);
    }
  }, [choice, isReady]);

  function saveChoice(analytics: boolean): void {
    const nextChoice: ConsentChoice = {
      version: 1,
      analytics,
      savedAt: new Date().toISOString(),
    };

    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(nextChoice));
    } catch {
      // Keep the choice active for this page session if browser storage is unavailable.
    }

    setChoice(nextChoice);
    setAnalyticsPreference(analytics);
    setSettingsOpen(false);
  }

  if (!isReady || (choice && !settingsOpen)) return null;

  return (
    <aside
      aria-labelledby="cookie-consent-title"
      aria-live="polite"
      className="fixed inset-x-0 bottom-0 z-[100] border-t border-slate-200 bg-white/95 shadow-[0_-12px_40px_rgba(15,23,42,0.16)] backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/95"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-5 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10 lg:py-6">
        <div className="max-w-3xl">
          <h2 id="cookie-consent-title" className="text-base font-semibold text-slate-900 dark:text-white">
            {settingsOpen ? 'Cookie and analytics settings' : 'Your privacy choices'}
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
            ChronoLens stores preferences and event/report state in your browser and uses a first-party cookie to
            help prevent duplicate reports. With your permission, Google Analytics 4 (loaded through Google Tag
            Manager) measures app usage. Optional analytics stays off unless you choose to allow it. Read our{' '}
            <Link href="/privacy" className="font-medium text-indigo-700 underline underline-offset-4 dark:text-indigo-300">
              Privacy Policy
            </Link>.
          </p>
          {settingsOpen && (
            <label className="mt-4 flex w-fit cursor-pointer items-start gap-3 rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-700 dark:border-slate-700 dark:text-slate-200">
              <input
                type="checkbox"
                checked={analyticsPreference}
                onChange={(event) => setAnalyticsPreference(event.target.checked)}
                className="mt-1 h-4 w-4 accent-indigo-600"
              />
              <span>
                <span className="block font-medium">Optional analytics (Google Analytics 4)</span>
                <span className="mt-0.5 block text-xs leading-5 text-slate-500 dark:text-slate-400">
                  Allow analytics cookies and usage measurement. You can change this choice later in Cookie settings.
                </span>
              </span>
            </label>
          )}
        </div>

        <div className="flex shrink-0 flex-wrap gap-2 sm:justify-end">
          {settingsOpen ? (
            <>
              <button
                type="button"
                onClick={() => saveChoice(false)}
                className="min-h-10 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Reject optional
              </button>
              <button
                type="button"
                onClick={() => saveChoice(analyticsPreference)}
                className="min-h-10 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
              >
                Save choices
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => saveChoice(false)}
                className="min-h-10 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                Reject optional
              </button>
              <button
                type="button"
                onClick={() => {
                  setAnalyticsPreference(false);
                  setSettingsOpen(true);
                }}
                className="min-h-10 rounded-lg border border-indigo-200 px-4 py-2 text-sm font-medium text-indigo-700 transition-colors hover:bg-indigo-50 dark:border-indigo-800 dark:text-indigo-300 dark:hover:bg-indigo-950"
              >
                Settings
              </button>
              <button
                type="button"
                onClick={() => saveChoice(true)}
                className="min-h-10 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-indigo-700"
              >
                Accept analytics
              </button>
            </>
          )}
        </div>
      </div>
    </aside>
  );
}
