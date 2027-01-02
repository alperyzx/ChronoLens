import assert from 'node:assert/strict';
import {
  buildBatchEventPrompt,
  buildBatchEventWeekPrompt,
  buildSingleEventPrompt,
  buildSingleEventWeekPrompt,
} from '../src/lib/gemini-prompt-builders';
import {GEMINI_CACHE_MODEL} from '../src/lib/gemini-context-cache';
import {generateCacheKey, getTTLUntilEndOfWeek, getTTLUntilMidnight} from '../src/lib/cache-file';
import {getISOWeekCacheId, normalizeCacheDate} from '../src/lib/cache-keys';
import {HISTORICAL_EVENT_CATEGORIES} from '../src/lib/historical-event-categories';

function assertWithinRange(value: number, minInclusive: number, maxInclusive: number, label: string): void {
  assert.ok(Number.isFinite(value), `${label} must be a finite number`);
  assert.ok(value >= minInclusive, `${label} must be at least ${minInclusive}`);
  assert.ok(value <= maxInclusive, `${label} must be at most ${maxInclusive}`);
}

function main(): void {
  const midnightTtl = getTTLUntilMidnight();
  const weekTtl = getTTLUntilEndOfWeek();

  assertWithinRange(midnightTtl, 1, 7 * 24 * 60 * 60, 'Midnight TTL');
  assertWithinRange(weekTtl, 1, 14 * 24 * 60 * 60, 'Week TTL');

  assert.equal(getISOWeekCacheId('2026-07-27'), '2026-w31');
  assert.equal(getISOWeekCacheId('2026-08-02'), '2026-w31');
  assert.equal(getISOWeekCacheId('2026-08-03'), '2026-w32');
  assert.equal(getISOWeekCacheId('2021-01-01'), '2020-w53');
  assert.equal(getISOWeekCacheId('2024-12-30'), '2025-w01');
  assert.equal(normalizeCacheDate('2026-07-29', 'week'), '2026-w31');
  assert.equal(
    generateCacheKey({ date: '2026-07-29', category: 'Art', viewType: 'week', version: 'v6' }),
    'chronolens_events_week_Art_2026-w31_v6'
  );

  const todayPrompt = buildSingleEventPrompt({
    date: '2026-05-05',
    category: 'Technology',
  });
  assert.match(todayPrompt, /Request month\/day \(anchor only\): 2026-05-05/);
  assert.match(todayPrompt, /Category: Technology/);

  const weekPrompt = buildSingleEventWeekPrompt(
    {
      date: 'This Week',
      category: 'Science',
    },
    {
      monthDay: 'May 3-9',
      startDate: '05-03',
      endDate: '05-09',
    }
  );
  assert.match(weekPrompt, /Week range: May 3-9/);
  assert.match(weekPrompt, /Start MM-DD: 05-03/);
  assert.match(weekPrompt, /End MM-DD: 05-09/);

  const batchTodayPrompt = buildBatchEventPrompt('2026-05-05');
  assert.match(batchTodayPrompt, /Request month\/day \(anchor only\): 2026-05-05/);
  assert.match(batchTodayPrompt, /Return an events array containing at least 6 candidate events/);

  const batchWeekPrompt = buildBatchEventWeekPrompt('This Week', {
    monthDay: 'May 3-9',
    startDate: '05-03',
    endDate: '05-09',
  });
  assert.match(batchWeekPrompt, /Week range: May 3-9/);
  assert.match(batchWeekPrompt, /Start MM-DD: 05-03/);
  assert.match(batchWeekPrompt, /End MM-DD: 05-09/);
  assert.ok(batchWeekPrompt.includes(`exactly these keys: ${HISTORICAL_EVENT_CATEGORIES.join(', ')}`));
  assert.match(batchWeekPrompt, /Return an events array containing at least 6 candidate events/);

  assert.equal(GEMINI_CACHE_MODEL, 'models/gemini-3-flash-preview');

  console.log('Gemini cache smoke test passed.');
  console.log(`Midnight TTL: ${midnightTtl}s`);
  console.log(`Week TTL: ${weekTtl}s`);
}

main();
