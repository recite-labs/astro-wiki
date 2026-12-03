/**
 * Site configuration — the AstroWiki equivalent of LocalSettings.php.
 */

export type Right =
  | 'read'
  | 'edit'
  | 'createpage'
  | 'createtalk'
  | 'minoredit'
  | 'createaccount'
  | 'editsemiprotected' // edit pages protected at level "autoconfirmed"
  | 'editprotected' // edit pages protected at level "sysop"
  | 'editinterface' // edit the MediaWiki: namespace
  | 'protect'
  | 'block'
  | 'userrights'
  | 'refreshlinks' // run Special:RefreshLinks
  | 'rollback' // one-click revert of a user's latest edits
  | 'move' // rename pages
  | 'suppressredirect' // move without leaving a redirect behind
  | 'delete' // delete pages (and see deleted history)
  | 'undelete'; // restore deleted pages

export const config = {
  /** $wgSitename */
  siteName: 'AstroWiki',
  /** Name of the project namespace (ns 4). MediaWiki uses $wgSitename by default. */
  metaNamespace: 'AstroWiki',
  /** $wgMainPageTitle */
  mainPage: 'Main Page',
  /** $wgCapitalLinks: uppercase the first letter of titles. */
  capitalLinks: true,

  /**
   * $wgGroupPermissions. '*' is everyone (including anonymous visitors), 'user' is every
   * logged-in account and 'autoconfirmed' is accounts that meet the thresholds below.
   * Other groups are assigned through Special:UserRights.
   *
   * Anonymous editing is OFF by default (MediaWiki ships with it on). Set
   * `'*': { edit: true, createpage: true, createtalk: true }` to allow it.
   */
  groupPermissions: {
    '*': { read: true, createaccount: true },
    user: { edit: true, createpage: true, createtalk: true, minoredit: true, move: true },
    autoconfirmed: { editsemiprotected: true },
    sysop: { editsemiprotected: true, editprotected: true, editinterface: true, protect: true, block: true, refreshlinks: true, rollback: true,
      suppressredirect: true, delete: true, undelete: true },
    bureaucrat: { userrights: true },
  } as Record<string, Partial<Record<Right, boolean>>>,

  /** Groups a bureaucrat can add or remove on Special:UserRights. */
  assignableGroups: ['sysop', 'bureaucrat'],

  /** $wgAutoConfirmAge (seconds) and $wgAutoConfirmCount. */
  autoConfirmAge: 4 * 24 * 3600,
  autoConfirmCount: 10,

  /** The first account created on a fresh wiki gets these groups. */
  bootstrapGroups: ['sysop', 'bureaucrat'],

  /** Sidebar links ([label, page title or URL]). */
  sidebar: [
    ['Main page', 'Main Page'],
    ['Recent changes', 'Special:RecentChanges'],
    ['Random page', 'Special:Random'],
    ['All pages', 'Special:AllPages'],
    ['Special pages', 'Special:SpecialPages'],
  ] as [string, string][],

  /** Interwiki prefixes: [[wikipedia:Foo]] → https://en.wikipedia.org/wiki/Foo */
  interwiki: {
    wikipedia: 'https://en.wikipedia.org/wiki/$1',
    w: 'https://en.wikipedia.org/wiki/$1',
    wikt: 'https://en.wiktionary.org/wiki/$1',
    mw: 'https://www.mediawiki.org/wiki/$1',
    commons: 'https://commons.wikimedia.org/wiki/$1',
  } as Record<string, string>,

  /**
   * PBKDF2 iterations for password hashing. 100,000 is the maximum Cloudflare Workers' WebCrypto
   * allows. Lower it if logins exceed your plan's CPU limit; existing hashes keep working because
   * the iteration count is stored with each hash.
   */
  passwordIterations: 100_000,
  minPasswordLength: 8,
  /** Session lifetime in seconds. */
  sessionLifetime: 30 * 24 * 3600,
  /** Failed logins allowed per account name within loginThrottleWindow seconds. */
  loginThrottleCount: 5,
  loginThrottleWindow: 300,

  /** Max page size in bytes ($wgMaxArticleSize, MediaWiki default 2 MiB). */
  maxArticleSize: 2 * 1024 * 1024,
};
