/**
 * Site configuration — the single place to edit between releases.
 *
 * Before publishing a new version:
 *  1. Set RELEASE.apkUrl to the public release asset URL of the APK.
 *  2. Set RELEASE.apkSha256 to the SHA-256 of that exact build.
 *  3. Drop real phone screenshots into public/screenshots/ and fill SHOTS.
 */

export const SITE = {
  name: 'Larv Code',
  /** Public site URL (used for canonical/OG links). Update if the repo changes. */
  siteUrl: 'https://habbashx.github.io/larv-code-web',
}

/** GitHub repo that publishes the APK releases (source of download counts). */
export const RELEASES_REPO = 'HabbashX/larv-code-web'
/** Public releases endpoint; download_count per asset gives the all-time total. */
export const RELEASES_API = `https://api.github.com/repos/${RELEASES_REPO}/releases?per_page=100`

export const RELEASE = {
  version: '1.1.1',
  versionCode: 3,
  sizeMb: '15.82',
  minAndroid: '7.0 (API 24)',
  apkUrl: 'https://github.com/HabbashX/larv-code-web/releases/download/v1.1.1/LarvCode-v1.1.1.apk',
  /** TODO(release): replace with the SHA-256 hash of the published build. */
  apkSha256: 'fccd3b3aaa1d8d42d5bfaaeb128d8a605c083a1f1884c2f25dd759ce098f5c60',
}

/** True once a real APK URL has been configured (guards placeholder links). */
export const hasApkUrl = (): boolean => RELEASE.apkUrl.startsWith('http')
export const hasSha = (): boolean => RELEASE.apkSha256.length >= 32 && !RELEASE.apkSha256.includes('REPLACE')

export const CONTACT = {
  author: 'Abd Allah Al Habbash (Habbash)',
  whatsappDisplay: '+972 56 716 2449',
  whatsappLink: 'https://wa.me/972567162449',
  telLink: 'tel:+972567162449',
  email: 'habbashx1@gmail.com',
  github: 'https://github.com/HabbashX',
  paypalWallet: '0567162449',
  whatsappGroup: 'https://chat.whatsapp.com/KOazhxNp5Tk8rXPVH0iwpp',
  instagramHandle: 'larv.ide',
  instagram: 'https://www.instagram.com/larv.ide/',
}

/**
 * Screenshots. Empty string = honest "screenshot coming soon" placeholder.
 * Put real captures in public/screenshots/ (e.g. "screenshots/editor.png")
 * and reference them here — the gallery and hero pick them up automatically.
 */
export const SHOTS: Record<'hero' | 'editor' | 'run' | 'terminal' | 'sql' | 'agent' | 'api' | 'guide', string> = {
  hero: '',
  editor: '',
  run: '',
  terminal: '',
  sql: '',
  agent: '',
  api: '',
  guide: '',
}
