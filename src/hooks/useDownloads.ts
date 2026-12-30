import { useEffect, useState } from 'react'

import { RELEASES_API } from '@/config/site'

/**
 * Aggregate APK download count, read from the public GitHub Releases API.
 *
 * Every APK is published as a GitHub release asset, so GitHub already counts
 * each download per asset. We sum the `.apk` assets across all releases to get
 * the all-time total. No cookies, no identifiers, no developer server: the
 * number is public and the same for every visitor. Results are cached in
 * sessionStorage for a few minutes to stay well inside GitHub's anonymous
 * rate limit; if the request fails the stat is simply not shown.
 */

interface ReleaseAsset {
  name?: unknown
  download_count?: unknown
}

interface Release {
  assets?: unknown
}

const CACHE_KEY = 'larv.downloads'
const CACHE_TTL_MS = 5 * 60 * 1000

let shared: number | null = null
let started = false
const listeners = new Set<(count: number | null) => void>()

function readCache(): number | null {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const parsed: unknown = JSON.parse(raw)
    if (typeof parsed !== 'object' || parsed === null) return null
    const { count, at } = parsed as { count?: unknown; at?: unknown }
    if (typeof count !== 'number' || typeof at !== 'number') return null
    if (Date.now() - at > CACHE_TTL_MS) return null
    return count
  } catch {
    return null
  }
}

function writeCache(count: number): void {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ count, at: Date.now() }))
  } catch {
    // Storage may be unavailable (private mode); the live value still works.
  }
}

function publish(count: number | null): void {
  shared = count
  for (const listener of listeners) listener(count)
}

async function fetchDownloadCount(): Promise<number | null> {
  try {
    const res = await fetch(RELEASES_API, {
      headers: { Accept: 'application/vnd.github+json' },
    })
    if (!res.ok) return null
    const data: unknown = await res.json()
    if (!Array.isArray(data)) return null

    let total = 0
    for (const release of data as Release[]) {
      const assets = Array.isArray(release?.assets) ? (release.assets as ReleaseAsset[]) : []
      for (const asset of assets) {
        if (typeof asset?.name !== 'string') continue
        if (!asset.name.toLowerCase().endsWith('.apk')) continue
        const count = Number(asset.download_count)
        if (Number.isFinite(count) && count > 0) total += count
      }
    }
    return total
  } catch {
    return null
  }
}

function start(): void {
  if (started) return
  started = true

  const cached = readCache()
  if (cached !== null) publish(cached)

  void fetchDownloadCount().then((count) => {
    if (count === null) return
    publish(count)
    writeCache(count)
  })
}

export function useDownloads(): number | null {
  const [count, setCount] = useState<number | null>(shared)

  useEffect(() => {
    const listener = (next: number | null): void => setCount(next)
    listeners.add(listener)
    setCount(shared)
    start()
    return () => {
      listeners.delete(listener)
    }
  }, [])

  return count
}
