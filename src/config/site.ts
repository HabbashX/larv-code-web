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

export const RELEASE = {
  version: '1.1',
  versionCode: 2,
  sizeMb: '15.8',
  minAndroid: '7.0 (API 24)',
  apkUrl: 'https://github.com/HabbashX/larv-code-web/releases/download/v1.1/LarvCode-v1.1.apk',
  /** TODO(release): replace with the SHA-256 hash of the published build. */
  apkSha256: 'f723ca118569571467dc2226d8e65446762e6e726866a69ecc3b19d1bfb52007',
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
