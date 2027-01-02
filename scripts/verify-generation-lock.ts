import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

async function main(): Promise<void> {
  const cacheDir = await mkdtemp(path.join(os.tmpdir(), 'chronolens-generation-lock-'));
  process.env.CACHE_DIR = cacheDir;

  try {
    const { acquireCacheLock, releaseCacheLock } = await import('../src/lib/cache-file');
    const lockKey = `test-${randomUUID()}`;
    const firstOwner = randomUUID();
    const secondOwner = randomUUID();
    const thirdOwner = randomUUID();

    assert.equal(await acquireCacheLock(lockKey, firstOwner, 5_000), true);
    assert.equal(await acquireCacheLock(lockKey, secondOwner, 5_000), false);

    await releaseCacheLock(lockKey, secondOwner);
    assert.equal(await acquireCacheLock(lockKey, secondOwner, 5_000), false);

    await releaseCacheLock(lockKey, firstOwner);
    assert.equal(await acquireCacheLock(lockKey, secondOwner, 5_000), true);
    await releaseCacheLock(lockKey, secondOwner);

    const expiringLockKey = `${lockKey}-expiring`;
    assert.equal(await acquireCacheLock(expiringLockKey, firstOwner, 100), true);
    await new Promise(resolve => setTimeout(resolve, 150));
    assert.equal(await acquireCacheLock(expiringLockKey, secondOwner, 5_000), true);

    await releaseCacheLock(expiringLockKey, firstOwner);
    assert.equal(await acquireCacheLock(expiringLockKey, thirdOwner, 5_000), false);

    await releaseCacheLock(expiringLockKey, secondOwner);
    assert.equal(await acquireCacheLock(expiringLockKey, thirdOwner, 5_000), true);
    await releaseCacheLock(expiringLockKey, thirdOwner);

    console.log('Generation lock ownership checks passed.');
  } finally {
    await rm(cacheDir, { recursive: true, force: true });
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
