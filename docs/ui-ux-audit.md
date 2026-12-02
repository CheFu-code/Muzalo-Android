# Muzalo UI/UX audit and implementation

Audited 2 December 2026 using expo-native-ui and ui-ux-pro-max. This is a source-level audit; native visual acceptance remains outstanding.

## Findings before implementation

| Area | Inconsistency | Implementation |
| --- | --- | --- |
| Theme | Static dark palette alongside a separate system-dependent palette; app forced dark; playback arrows hardcoded white | One reactive brand palette for both themes, persisted System / Light / Dark choice, themed navigation and system bars |
| Browsing | Songs used a custom page title while artists and playlists used stack titles; three separate search implementations | Songs now uses a native stack title. All three searches use the shared search field, with visible focus and clear actions |
| Surfaces | Rounded tab-bar corners and blur, heavily rounded artwork, boxed playback controls, multiple shadow systems | Flat tab bar, restrained 8–12 point artwork and control corners, unboxed transport controls, subtle CSS shadows |
| Typography | Body sizes from 11 to 16 points; fixed-height music rows; small secondary text in mini-player | Shared type scale, larger shared body and secondary text, growing track rows, readable counters |
| Touch | Shared icons and playback controls were 44 points on Android | Shared icons and transport controls use 48 point targets and retain descriptive labels and state |
| Artwork | Different placeholders; failed images could remain broken in track, playlist and mini-player rows | Shared expo-image artwork with a themed vector fallback and recycling key |
| Responsiveness | Fixed mini-player clearance; fixed queue geometry at large text; player controls could overflow in landscape | Scaled mini-player height and content clearance, scaled queue row geometry, scrollable player at large text sizes and in landscape, bounded content widths |
| Motion | Forced 100ms modal transitions; animated lyric/list scrolling ignored reduced motion | Platform navigation duration, reduced-motion-aware transitions, scrolling and drag settling; 100ms opacity feedback on shared buttons |
| Forms | Field styling differed from search and did not expose a clear focus state | Shared input tokens, visible focus boundary, themed keyboard, retained existing labels and save handlers |

## Design system

Keep the music and album art in the foreground. Preserve the established teal identity: deep ink and soft mint at night; mineral white, forest teal and dark green text in daylight. Accent color identifies primary actions and selected states. Errors have separate foreground and background tokens and continue to include explanatory text.

Use the system font, a 12/13/14/16/18/26/32 type scale, and the shared 4/8-point spacing rhythm. Body text is 16/24; secondary copy is 14/22. Use small corners on controls and artwork, circular artist portraits, and larger corners only for sheets. Avoid new gradients, decorative entrance animations and nested card surfaces.

Implementation sources:

- `constants/tokens.ts`: semantic palettes, type/spacing/radius tokens, theme and scaled mini-player hooks.
- `constants/appearance.ts`: persisted preference; ordered writes, storage failure recovery and protection against stale hydration.
- `components/ui.tsx`: theme-dependent shared styles, buttons, search, fields, artwork, headings and empty states.
- `components/native-icon.tsx`: SF Symbols on iOS and Material icons for mapped controls on Android; existing Ionicons fallback for other glyphs.
- `constants/layouts.ts`: shared native header configuration.

Both ui-ux-pro-max design-system queries returned music-related guidance but also marketing-page layouts and unsuitable display fonts. Those outputs were not persisted or adopted wholesale. The native accessibility and interaction rules, existing brand, and the user's explicit constraints take precedence. Supporting Expo router, animation and UI references were read from the official Expo skills repository because they were absent locally. Existing sliders, switches and sheets remain in place; this change does not add an unverified native UI dependency.

## Screen coverage

| Screens | Reviewed and updated |
| --- | --- |
| Songs, favorites, artists, playlists | Themes, browsing headers, search, rows, selected state, empty states and player clearance |
| Artist, album and playlist detail | Shared collection styling, artwork, text, search and player clearance |
| Now playing and queue | Themes, transport icons, artwork, responsive sizing, queue view geometry, reduced motion and dismissal |
| Playlist creation and add-to-playlist | Shared fields, artwork, buttons, theme, existing keyboard and pending-save behavior |
| Track details, metadata editing and relinking | Shared readable data, fields, actions and themes |
| Plain lyrics, timed lyric editing and synchronization | Shared fields and text, themed playback controls, reduced-motion-aware scrolling |
| Settings, track options, library controls | Appearance preference, themes, shared typography, scrims and destructive colors |
| Startup, recovery and playback failure | Themed loading, messages and existing recovery actions |

Playback, database operations, scanning, sorting, favorites, playlist mutations, lyrics persistence, downloads, background service and widgets are unchanged. Queue measurements are normalized to the existing reorder algorithm's coordinate scale; its ordering rules are unchanged. Legacy unreachable `LayoutScreen` and the unused artwork-color hook were not redesigned.

## Verification

- All 88 Node tests pass: 82 existing regressions plus six appearance/contrast tests.
- Automated contrast checks cover primary/secondary/accent/error text against all solid content surfaces in both palettes, button labels, selected states, destructive actions and field boundaries.
- Appearance tests exercise restoration, invalid saved values, slow storage reads, failed writes, write ordering, system-mode selection and large-text mini-player clearance.
- TypeScript comparison: 260 diagnostics at HEAD and 246 after the UI changes, with no additional diagnostics grouped by file and error code. Full type checking is not clean in the existing checkout.
- At the initial audit, a standalone hook check could not initialize because the installed `hermes-parser` entry point was missing. A subsequent `npm ci --no-audit --no-fund` restored that package.
- At the initial audit, full ESLint could not initialize because `tsconfig-paths/lib/tsconfig-loader` was missing. The dependency repair restored it; source lint has not yet been revalidated.
- At the initial audit, Metro could not initialize because `source-map/lib/util` was missing. The dependency repair restored it, reapplied the Track Player patch, and allowed Expo/Metro startup. The deprecated navigation-bar `visibility` option was replaced with `hidden: false`. Package requirements and the lockfile were unchanged.
- Expo agent status reports Expo Go incompatibility and no connected Android device or emulator. A native runtime walkthrough and release-performance measurement were therefore not possible. Automatic appearance and orientation configuration changes require a native rebuild.

## Native acceptance still required

On the development client, verify 375-point and large phones, tablet, portrait and landscape in both themes. Exercise the largest text sizes and reduced motion. Check search shortcuts and no-result searches; failed artwork; scanning permission denial and recovery; playing, pausing, seeking and skipping; queue drag/reorder and move buttons after text-size changes; plain and timed lyrics; failed and successful saves; cancelled downloads; modal back/dismiss; keyboard visibility; and VoiceOver/TalkBack focus order. Inspect album-art background contrast on real hardware.

The existing playlist loader catches database errors without exposing an error state to its callers. That is a remaining service-to-UI issue: the redesign preserves its contract instead of changing data-layer behavior. Do not interpret a passing source audit as production sign-off until native acceptance and dependency repair are complete.

References: [Expo UI](https://docs.expo.dev/versions/latest/sdk/ui/), [Expo router skill](https://github.com/expo/skills/blob/main/plugins/expo/skills/expo-router/SKILL.md), [Expo animation skill](https://github.com/expo/skills/blob/main/plugins/expo/skills/expo-animation/SKILL.md), [Reanimated reduced motion](https://docs.swmansion.com/react-native-reanimated/docs/device/useReducedMotion/).
