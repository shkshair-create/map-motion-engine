## v2.78.0 — Non-destructive saved-look rename

- Select a named look, open Rename, edit the prefilled name and explicitly confirm. Cancel or Escape leaves saved data unchanged and returns focus.
- Names are trimmed, required and bounded to 80 UTF-16 units. Case-insensitive NFC collisions with another look are rejected without overwrite. The look ID, theme, active appearance, scene data and every other look remain intact.
- Roman Urdu, Urdu and Hindi controls, validation feedback and Help; mobile-sized dialog with keyboard focus and RTL-safe layout. Existing JSON merge/export formats are unchanged.
- Browser fixture: [regression-v278.html](./regression-v278.html). 27/27 passed on deployed v2.78, including atomic rejection, cancellation, localization, JSON round trips and simulated-storage reload persistence.
- Prior browser suites on v2.78: v273 26/26; v274 44/45; v275 60/62; v276 70/70; v277 74/75. All four failures are obsolete exact-version/banner assertions (v274/v275/v277 banner, v275 API version); no functional assertion failed. Fixtures remain unmodified.
- Verification limits: no physical-device/browser matrix, full audio/video encoding or true network-disconnected reload was exercised for this release. Offline shell caching and readiness are checked separately. No external runtime dependency was added.

# Map Motion Engine

## v2.5.0 — Background music & auto-ducking

- A second **local music track** sits under imported narration. Import audio up to 8 MB / 10 minutes; there are no uploads, bundled commercial songs or external runtime dependencies.
- Set independent music/narration volumes, project start, source trim in/out (0 means file end), loop, fade in/out and duck depth; click **Apply mix settings**. Remove music without removing narration. Choose music with a seamless loop if repeating: this version uses a hard repeat.
- Auto-duck follows imported narration signal energy (RMS threshold 0.012; 40 ms attack, 180 ms hold, 300 ms release), not semantic speech. Noise/breaths may also duck. Browser TTS remains preview-only and does not drive ducking.
- Preview, WebM/Opus and supported MP4/AAC use the same Web Audio mixing graph and peak compressor. Music follows the project clock across pause/resume and playhead preview. AAC remains capability-gated; unsupported MP4 audio is announced, with WebM the audio-preserving alternative. Mixed exports are limited to ten minutes.
- Original narration and music plus settings persist in portable Scene JSON/autosave; track references are shared in undo history instead of repeatedly serializing large base64 strings. Two 8 MB recordings may exceed browser storage quota; **save JSON**. The existing 25 MB JSON import cap still applies.

Music is optional and older projects load without it. New project field (data abbreviated):

```json
{"music":{"name":"licensed-bed.wav","data":"data:audio/wav;base64,...","volume":0.2,"start":0,"trimIn":0,"trimOut":0,"loop":true,"duck":true,"duckLevel":0.25,"fadeIn":0.5,"fadeOut":1}}
```

### Verification scope

Synthetic local WAV tests measure ducking/recovery and finite stereo sample output, compare duck-off behavior, verify source trim/project start/non-loop silence and loop continuation, reject out-of-file trims, remote audio URLs and mixed exports over ten minutes, and exercise the real file-input decode path. Browser-canvas screenshot appearance, audible Hindi/Urdu TTS, AAC-in-MP4, real AI calls and screen-reader speech remain owner-device checks; no such checks are claimed here.

## v2.4.0 — Territories, campaigns & route tracing

### Editing and choreography

- Select one or multiple countries/territories in **Scene properties → Territories & campaigns**, then add a polygon fill. Current Natural Earth units can be combined into an illustrative empire extent; they are not historical-border reconstructions.
- Each fill has its own faction color, **crossfade** or neutral radial **wipe**, contested **hatching**, start, reveal duration and draggable start slider. Fill stays inside target polygons; border emphasis pulses during transition. Completed elements hold until scene end. Reuse faction colors across scenes.
- Enter one gazetteer place/alias or explicit **longitude, latitude** per line. Ambiguous names require coordinates. **Campaign legs** creates a curved, tapered arrow for each adjacent pair, each with independent timing and bend. Arrow reveal follows cumulative sampled path distance, and its head follows the tangent. Retreat uses a broken stroke rather than the invasion body.
- **Dashed route** traces a multi-point journey with marching dashes, editable color/width/dash length/gap. **Battle at last point** adds canvas crossed swords and optional date text; **Attach scene date badge** copies existing scene badge text without coupling their timings.
- Canvas **Motion point** appends free points. Country cards offer **Highlight this territory** and **Arrow from/to this country**; the latter appends/prepends the country capital/label anchor to the builder, then the other endpoint must be added.
- Default legs stagger by 1.5 seconds and extend the scene when necessary, up to 120 seconds. Up to 100 elements/scene and 150 points/path. Start and duration are scene-relative; completed elements hold, and a shortened scene clips elements beyond its end. Review timing after waveform or duration changes. Camera flights, captions, counters and badges can accompany motion.
- Flat maps use the existing 10m-source polygons. Globe fills follow the visible hemisphere; paths whose endpoints are behind the globe are omitted. Dense labels, crossing paths and multiple panels can still require deliberate framing, staggered timing or label toggles. Routes are illustrative geometry, not road directions or claims of actual historical movements.
- **Watermark-free:** no watermark, logo or branding overlay was added to the editor canvas, landscape/portrait MP4 or WebM renderer. Only authored scene content and selected map labels appear in the videos.

### Portable schema

New data is stored in each scene's `extras.motion` array and survives Scene JSON, autosave restore, duplicate and undo/redo. No external runtime dependency or new data asset was added. Existing source/licensing notes below still apply.

```json
[
  {"id":"territory-1","kind":"highlight","countries":["IND","PAK"],"color":"#38bdf8","reveal":"crossfade","hatch":false,"start":0,"duration":1.5},
  {"id":"leg-1","kind":"arrow","points":[[39.83,21.42],[39.61,24.47]],"color":"#f97316","width":18,"bend":0.22,"retreat":false,"start":1.5,"duration":1.5},
  {"id":"route-1","kind":"route","points":[[31.24,30.04],[39.83,21.42],[39.61,24.47]],"color":"#fde047","width":5,"dash":[16,10],"start":3,"duration":2},
  {"id":"battle-1","kind":"battle","points":[[35.22,31.77]],"color":"#ffffff","width":18,"date":"٦٣٦","start":5,"duration":0.5}
]
```

Colors are #RRGGBB. Country IDs are bundled Natural Earth identifiers. Points are [longitude, latitude]. Width is nominal map pixels; arrow bend is -1…1; dash is [length,gap]. Dates are editable text, not verified chronology. JSON schema version remains 1 for backward compatibility; old projects get an empty motion array. This milestone does not add historical empire presets, route packs, APIs or AI providers.

### Verification (3 December 2026)

- Live source/deployment checks after each implementation batch; inline JavaScript syntax checks and timeline samples in both aspects.
- Multi-country cyan crossfade, red contested wipe, India and Pakistan/Bangladesh/Nepal fills; two curved invasion legs, pink retreat, yellow multi-point route, battle/date, simultaneous counter/date and camera movement. **12-second H.264 MP4 exports at 1280×720 and 720×1280** downloaded and inspected end-to-end: no blank frames, new features visible. A readability pass put labels above fills and added a battle halo. Dense overlays can still need manual spacing.
- Exact motion JSON roundtrip and invalid-color rejection; autosave actual reload; duplicate, undo and redo; country shortcuts, gazetteer multi-leg builder, free map points, timing slider and scene-date attachment.
- All 13 templates sampled at start/middle/end in both aspects; six palette smoke checks; Script-to-Scenes two-line review/build, animated counter/date rendering, India card fields, zoom-aware country-to-city label draw calls. A synthetic local WAV decoded to waveform and a real boundary drag changed adjacent durations 8/4s to 7.26/4.74s while preserving the 12s total and motion data; no audio playback or AAC test.
- Current feature panel checked in a **390px viewport**, no horizontal overflow; runtime resource audit observed only same-origin bundled map-detail JavaScript and relief PNG. Only index/README text changed; no runtime downloads, tiles, fonts, libraries, purchases or provider calls added.
- Environment limits: browser canvas screenshots appear black, so exported video and DOM/JSON/draw-call evidence were used. Audible TTS, AAC/audio quality and screen-reader audits remain owner-device checks, not claimed passed. This is a rendering/regression check, not a historical/geographic fact audit.


## v2.3.0 — Map detail & country scenes

This milestone upgrades flat-map detail and adds offline country scenes. Source dates and rendering tradeoffs are below.

### Offline sources and vintage

- Natural Earth public-domain data, downloaded **2026-12-03** from [the upstream vector repository](https://github.com/nvkelso/natural-earth-vector/tree/master/geojson): 10m admin-0 countries, populated places, rivers/lake centerlines, lakes and geography-region polygons (deserts). [Natural Earth public-domain terms](https://www.naturalearthdata.com/about/terms-of-use/).
- **Wikidata CC0 snapshot, 2026-12-03**: currency (P38), official language (P37), and reference area in km² (P2046), joined through Natural Earth's WIKIDATAID. [Wikidata structured-data license](https://www.wikidata.org/wiki/Wikidata:Licensing). Deprecated, ended, explicitly uncertain and future-start currency/language claims are excluded; preferred claims take precedence. Missing labels are omitted, never invented. Multiple published current values are retained. Reference area uses one unambiguous preferred/current km² amount; otherwise the card explicitly shows approximate mapped polygon area, not an administrative-area statistic.
- Population is Natural Earth's **POP_EST**, with the individual **POP_YEAR shown on the card** (often 2019), not a live count. Capitals follow the Natural Earth populated-place snapshot and may differ from later administrative changes. Country/territory names and borders, including disputed mapped units, are source cartography, not statements of recognition. Neighbor means a shared mapped land edge, not maritime proximity. All statistics are source snapshots rather than current legal or travel advice.

### Geometry, loading and performance tradeoffs

The same-origin map-detail-data.js bundles **258 country/territory geometries, 2,512 city records and 505 river/lake/desert features**. The merged gazetteer has **2,560 places** (2,105 additions to the original 455). Original entry ordering and Urdu/Hindi aliases are preserved; new Natural Earth variants are merged where provided. No transliterations are fabricated.

Flat-map geometry comes from **1:10m source data**, simplified with Douglas–Peucker tolerance **0.008°** (about 0.9km latitude), rounded to four decimals; physical layers use 0.012°. This is not unsimplified survey-resolution data. Small island rings are retained. Cached canvas paths and offscreen bounds checks avoid rebuilding geometry each frame. The lightweight legacy globe and side-by-side silhouette projections are retained; physical/relief layers target flat maps. Relief blends the existing local Natural Earth II shaded-relief raster subtly over the theme; it is not a new elevation model or a tile service.

The payload is gzip-compressed JSON embedded as base64, decoded using the browser's native **DecompressionStream**. No CDN, library, font, API key or map service is used at runtime. Older browsers without this API retain the legacy map and receive an explicit detail-loading error. Export waits for detail data and requested relief assets. Keep the JS bundle and existing raster beside index.html on the same static origin.

Working-tree assets are about **5.6 MB** (well below the 50 MB target); the final report also records GitHub’s repository/history size. The data asset is about 2.41 MB before HTTP transfer compression. Detailed world rendering repeats across the antimeridian so close-up country scenes can straddle ±180°.

### Country scenes and editing

Scene properties → **Map detail & country features** provides detail, physical-feature, terrain and zoom-label toggles. Select a country for its source card, up to 12 major-city markers and mapped land-neighbor highlighting/labels. Choose English, Hindi or Urdu country names, with English fallback for unavailable translations. The full textual card below the controls remains available when canvas text is abbreviated.

**Fly camera to country** changes the flat-world endpoint while retaining its start. **Use population / area in existing counter** fills existing fields, without redesigning the counter. The country card fades with Extras timing; switch it off when combining overlapping Extras panels. Map settings are per-scene extras, saved in JSON/autosave and copied by duplication. Old projects use defaults; malformed switches, country IDs and language values are rejected.

### Verification

- Pages foundation c262c3b and integration 0712ca4 deployed successfully. A clean live load reports 258 mapped units, 2,560 places and 505 physical features. Resource timing showed **zero external-origin requests**. The detail script transferred about 1.82 MB with HTTP compression.
- Controlled exported-video A/B inspection against the unchanged v2.2.1 painter confirmed visible fjord inlets/offshore islands (Norway), more Greek islands and curved coasts, and Bangladesh delta channels. Source vertex counts in sampled boxes increased 12→2,030;113→3,194;49→1,155 respectively. A border box increased 62→772; source borders remain cartographic approximations, not legal boundaries.
- Full 12-second, eight-scene H.264 MP4s were exported and inspected end to end in landscape **1280×720** and portrait **720×1280**, with real media metadata checked separately. No blank/corrupt frames were observed. Cards and multilingual/date/counter overlays remained readable. Country cards intentionally cover some map area; switch them off for uninterrupted geography.
- A controlled Himalaya relief-off/on export confirmed visible grayscale mountain shading on the dark/red style after increasing the soft-light treatment to 0.65 and contrast to 1.8. This remains documentary relief, not an elevation-accuracy test.
- Live country checks covered Pakistan, Saudi Arabia, Turkey, Indonesia and Egypt: sourced capitals/populations/areas/currencies/languages, marker/neighbor toggles, Hindi/Urdu names, fly endpoint and population/area counter shortcuts. Population dates and source caveats are visible; these are not assertions that every statistic is current.
- Zoom 1/2.8/5 command checks transitioned from country labels to city labels without simultaneous country/city clutter. Physical-layer toggling changed drawing commands; relief used only the local raster.
- Script-to-Scenes matched new Faisalabad records in Latin, Hindi and Urdu, plus Kumasi and Davao; Victoria stayed ambiguous. Built scenes retained caption languages and metadata through JSON validation.
- New settings passed JSON roundtrip, rejection of malformed switches/country IDs/languages, duplication/undo/redo, autosave and fresh-page restore. All **13 templates in both aspects** rendered without command errors. Existing negative/decimal/grouped counters and date rendering were exercised; the QA exports include an Urdu date and animated population.
- A synthetic WAV decoded locally without playback. Numeric and Shift+arrow changes plus an actual pointer drag adjusted adjacent waveform boundaries, kept total duration fixed, retained new map settings and scaled captions. No audible narration/TTS or AAC-in-MP4 check was attempted.
- A 390px iframe layout check found no horizontal document overflow and included the new country controls. This is a layout/DOM check, not a screen-reader or phone-hardware audit.
- Owner-device checks remain: AAC-in-MP4 support, audible/system TTS capture, real user-key AI requests, screen-reader behavior and device-specific font/codec performance. No paid API, real AI-provider request, purchase or external runtime dependency was introduced.


## v2.2.0 — Animated stats & date badges

Scene properties → Animated stats & date badges extends the existing Count from/to, Stat label/suffix and Stat timing controls. Add a prefix, 0–3 decimal places, optional thousands grouping and linear/ease-out count animation. Negative, descending and decimal values are supported within ±1 trillion. Blank stat label hides the counter. Reduced motion renders final values.

Date badges accept up to 40 characters, including Hindi/Urdu/Arabic, with independent start and visible duration in seconds. Blank text hides the badge. Timing is fitted/clipped to the scene. Dates fade in for up to 0.3 seconds (no fade for reduced motion), then hold until the end. The top strip is reserved for the date; long text fits its width. Dates are editorial text, not historically verified data. Both landscape and Shorts use the same deterministic rendering as export.

Settings survive project JSON, autosave, undo and duplication through scene data. Old JSON defaults remain compatible; malformed new numeric settings are rejected on import.

Verification: deterministic formatting, JSON roundtrip/invalid input rejection, RTL date drawing commands, all 13 starters in both aspects. Canvas screenshots are unavailable in the test environment; no AAC, audible TTS, AI-provider or screen-reader audio tests were attempted.

## v2.1.0 — Script to Scenes (offline)

1. Open **Script to Scenes** above the studio. Paste Roman Urdu / English (Latin), Hindi (Devanagari), or Urdu (Arabic script), one narration line per scene. Blank lines are skipped. Limits: 1–30 non-empty lines, 600 characters per line, 16,000 total. Split oversized lines rather than losing text.
2. Choose any of the thirteen starters in **Draft template**, then **Review split / re-split from script**. The review shows source line numbers, estimated durations, language/direction and place matches. Latin defaults to English/LTR (including Roman Urdu), Devanagari to Hindi/LTR, Arabic script to Urdu/RTL. Mixed lines follow Arabic-script, then Devanagari precedence; correct the language in normal caption controls when needed.
3. Review camera targets. Matching is deterministic, whole-name, Unicode-aware and local to the 455-place gazetteer, including stored Hindi/Urdu variants and common aliases such as Dilli, Bombay, Bangalore and Makkah. Longer overlapping names win. Multiple distinct places and common shared names such as Hyderabad require review instead of an automatic choice. This is not geocoding or linguistic understanding: the gazetteer is finite and ambiguity warnings are not exhaustive. Each scene has a full place dropdown; for unknown places, edit camera coordinates afterwards.
4. **Replace project with reviewed draft** opens a normal editable project. A confident target centers a world camera (or the globe for a globe starter); unmatched/ambiguous lines keep the previous scene view, initially the starter opening view. The starter supplies palette, map art, particles, camera easing and timing style; example routes, counters and story/comparison overlays are cleared, not presented as facts from the script. Every line becomes narration plus a full-duration caption. Estimated duration is the larger of words / 2.4 or Unicode characters / 14, plus 0.5 seconds, rounded up to tenths and bounded to 2–120 seconds. Adjust duration/captions in the editor.
5. Composition aspect is retained: choose portrait for Shorts or landscape. Import recorded narration afterwards; draft durations become the initial waveform boundaries. Move neighboring boundaries with the existing sync controls for exact timing.
6. Save **Scene JSON**. It preserves editable scenes, aspect and optional audio, plus top-level `scriptToScenes` version 1: editable source text, starter name and original line/scene-ID/place associations. Manual scene edits remain authoritative; the original split is provenance, not a second timeline. Source edits are saved with a built project. Re-split reviews the current source; building again deliberately replaces all scenes/manual edits and removes attached audio. Save a JSON backup first. Browser-local autosave also retains script metadata.

The feature needs no AI, API key, network service or new runtime dependency. Optional user-key AI remains separate and is never called by this flow. Help displays **v2.1.0**. Natural Earth map art remains same-origin/public-domain; the prior watermark-removal change is preserved.

### v2.1.0 verification and limits

Live checks covered Roman Urdu, Hindi and Urdu detection; whole-name and alias matches; unmatched fallback and multi-place review; manual camera correction; empty/overlong input; editable scene names/durations; fresh rebuilding; save/import through the normal JSON handlers; and script metadata validation. An imported local test WAV decoded into the waveform with initial boundaries at 0, 3.2, 6.0 and 8.2 seconds. Moving the first boundary to 3.3 changed only its neighboring scene durations (3.3 / 2.7 / 2.2); JSON preserved them. No AAC-in-MP4 check was performed.

All thirteen original templates passed schema validation and scene start/middle/end draw checks in both aspects (18 scenes per aspect, 108 draw checks). Downloaded script-built H.264 MP4s were inspected end to end: 1920×1080 landscape and 1080×1920 portrait, 8.2 seconds, visible maps and all three Roman Urdu captions, without blank frames or clipping. These are sampled workflows, not certification of every custom scene or device.

The live panel was exercised in a 390px iframe viewport: inputs, review targets and build controls stayed within the panel without horizontal overflow. A fresh load restored script metadata/source from browser-local autosave. Main-world resource timing showed only the same-origin Natural Earth PNG and zero external resource requests during the tested load (no optional provider call was made).

Test-browser canvas screenshots are black; video checks use exported files, and editor checks use DOM/JSON state. AAC-in-MP4 audio, audible TTS, real AI-provider calls and screen-reader audits remain intentionally owner-device-only. Review pronunciation, target-device codecs and final composition on the intended phone.

## v2.0.0 — vertical YouTube Shorts

Choose **Composition aspect → YouTube Shorts · Portrait 9:16** before composing. The preview and template thumbnails follow the target aspect. Recommended: **1080 × 1920, 30 fps, Standard 8 Mbps**; **720 × 1280** is a smaller-file alternative. Existing landscape resolutions remain. Changing export resolution also switches preview aspect, rather than stretching a landscape composition.

- Both deterministic H.264 MP4 and real-time WebM use the same composition. For imported narration when AAC encoding is unavailable, select **Use WebM compatibility mode** to retain Opus audio. Keep the studio visible and tab foregrounded during real-time recording.
- Camera longitude/latitude and zoom survive aspect changes. Maps remain proportional; zoom 1 fits the narrow width. Use camera zoom for close-ups rather than expecting automatic cropping.
- Portrait titles, meanings, stats, quotes, Hindi/Urdu/Arabic captions and pin labels use bounded text areas. Country comparisons and common-scale shapes stack vertically. Long text wraps and shrinks; exceptionally oversized text is ellipsized. Split long captions into short cues for readability. Check final exports against the target platform interface; margins do not guarantee clearance from every YouTube overlay.
- All thirteen templates support both aspects, including opening and closing scenes. Loading a template preserves aspect. Scene JSON stores top-level `aspect: "portrait"` or `"landscape"`; older JSON defaults to landscape. Help displays the release version.

### Validation and device checks

All 13 templates were exercised in both aspects at every scene start/middle/end. Camera center and inverse projection checks covered zoom 1, 2 and 5. Downloaded 1080×1920 portrait and 1920×1080 landscape H.264 MP4s showed maps/routes and readable Hindi titles/Urdu captions, without blank frames or clipping. A 36-second portrait sampler covered all 18 starter scenes, distance labels, stacked comparisons and closing titles; comparison contrast findings prompted an opaque label strip. Portrait WebM downloads were checked with and without an imported local test tone; the compatibility export retained that tone. New controls fit a 390px viewport. No external runtime dependency or service was added.

Test-browser canvas screenshots are black; visual inspection uses exported files instead. This does not certify every custom scene or device. AAC-in-MP4 audio, audible Hindi/Urdu TTS, real AI provider calls and screen-reader behavior were deliberately not tested. Review a short export on the target phone before producing a full video.


A local-first, cinematic documentary map studio. Plain static HTML, CSS and JavaScript: no build step, no backend, no required API keys, no runtime CDN/font/map requests and no required account. Hosting is replaceable. Download index.html plus natural-earth-ii-50m.png for realistic scenes and use them on another static host unchanged, or open locally in a capable browser.

**Studio:** https://shkshair-create.github.io/map-motion-engine/

## Quick start

1. Open the studio and choose a live template card or the starter selector. Loading a template replaces the project, so export JSON first to keep earlier edits.
2. Select a scene. Edit its map, locations, route, camera, titles, stats, atmosphere and timing in the numbered property sections. Editing displays the completed scene.
3. Select a canvas click mode to add route points or location pins. Longitude/latitude inputs and the route textarea provide keyboard precision.
4. Play project to see every scene in order. Pause/Resume preserves time; Stop resets to the edited scene. Preview pauses when offscreen or the tab is hidden.
5. Export video, then use the download link. Always export Scene JSON as your portable editable backup.

## Thirteen editable templates

| Template | Demonstration |
| --- | --- |
| Journey Story | Two-scene route, pins and labels, arrival on the Natural Earth India map. |
| Region Explainer | Luminous India silhouette and a meaning-banner reveal. |
| Stat Documentary | Large animated counter; illustrative sample data, not factual statistics. |
| Timeline Story | Chronological events along a route, timeline bar and moving dashes. |
| Comparison | Europe/Africa map panels with versus-style numeric cards; sample values only. |
| Quote Documentary | Quote and attribution over a slow Middle East camera push, original book badge and embers. |
| Globe Opener | Rotating orthographic globe, great-circle red arcs, stars and chapter title. |
| Empire/Expansion | Four-stage area reveal over Africa. Illustrative growth, not a territorial or historical claim. |
| Hijra Journey | Arabia route between Mecca/Medina coordinates with editable stage labels; illustrative timing. |
| Empire Timeline | Editable historical-region timeline; illustrative stages, not reconstructed frontiers. |
| Trade Route Story | Five-stop Asia route with editable stage labels and timeline. |
| Campaign Timeline | Editable campaign-route timeline; illustrative geography, not historical frontiers. |
| Scale Comparison Story | Five-scene vibrant explainer: opening, realistic Chile zoom and distance bracket, equal-scale Chile/India silhouettes, illustrative red area reveal, closing. |

Gallery thumbnails render from the same scene engine, update only while in view, and stop during preview/export. Reduced-motion preference makes thumbnails static.

## Editing features

- Add, duplicate, delete and reorder scenes with Earlier/Later.
- Locations: name, longitude, latitude and a separate label. Click the visible globe disc to place globe points; rear-hemisphere pins are hidden.
- Routes: solid arcs, dashed, glowing, gradient fade and animated dashes. World routes choose the short antimeridian direction. Globe routes follow great-circle interpolation, hiding the rear hemisphere.
- Camera: start/end longitude, latitude, zoom 1–5; cinematic smoothstep, linear or cubic ease-out. Globe scenes additionally rotate 30 degrees across their duration. That ambient rotation is suppressed under prefers-reduced-motion.
- Overlays: title, meaning banner, stat counter, quote/attribution, chapter card, lower third, timeline events, two-region comparison cards and original vector pin/spark/book badges. Text wraps up to three lines; concise copy works best. Basic Urdu/Arabic direction/alignment uses installed system fonts; no external fonts are fetched.
- Timeline input: one 'year | event' per line, up to six events. Comparison exposes each side's name, number, suffix and regional map.
- Weather: dust, stars, snow, rain, embers and clouds. Particles use fixed index-based positions: no Math.random in the frame renderer.
- Per-element start/reveal duration. Timed elements stay visible after revealing, until scene end. Expansion clips the highlighted area in four deterministic circular stages, not historical polygons.
- Theme panel: documentary red, polar ice, archive amber, monochrome, plus custom background/land/accent/text colors.
- Undo/redo: up to 200 undo steps (201 in-memory project snapshots). Autosave uses browser localStorage and restores the project on next visit. Storage can be blocked/cleared; JSON is the backup.
- In-app Help explains controls, JSON, rendering/export and credits.

### Keyboard (outside text inputs)

| Shortcut | Action |
| --- | --- |
| Space | Play / pause / resume |
| Ctrl/Cmd + S | Export project JSON |
| Ctrl/Cmd + D | Duplicate scene |
| Ctrl/Cmd + Z | Undo |
| Ctrl/Cmd + Shift + Z | Redo |

## Quality-first browser export

The primary path is deterministic Canvas 2D rendering at fixed timestamps i/30, using VideoFrame + VideoEncoder to encode H.264 and an embedded MP4 muxer. Runtime preflight calls VideoEncoder.isConfigSupported for actual AVC configurations, rather than assuming API presence means codec support. Default: **1920×1080, 30 fps, 8 Mbps**; selectable landscape 720p/1080p/1440p or portrait 720×1280/1080×1920 and 1–16 Mbps, video-only unless imported audio passes AAC support checks, with a small Map Motion Engine watermark in each frame.

When H.264/WebCodecs is unavailable, or encoding fails at runtime, the app uses **MediaRecorder WebM** (VP9/VP8 as supported). The UI clearly announces this. MP4 is not universal. The fallback records in real time at a 30 fps target; actual pacing depends on browser/device load. Keep the canvas and tab visible for WebM; leaving them stops to a labeled partial file. Stop cancels offline MP4 without downloading an incomplete MP4, or finishes a partial WebM. The final download link remains available after automatic download is attempted.

No cloud renderer, remote transcoder or FFmpeg.wasm is used. MP4 media is muxed incrementally into immutable Blob storage, releasing encoded sample buffers per chunk. Metadata is written at the end (not fast-start); downloading still requires browser-managed storage for the complete movie. Long projects on low-memory devices should be exported in shorter sections. Codec support is a browser/OS capability, not a service quota. Recent desktop Chromium is a good starting point; other browsers may use the fallback or lack recording support.

## Maps and provenance

World and globe use **Natural Earth 110m** country geometry via world-atlas 2.0.2, embedded directly in index.html. Middle East, Africa, Europe and Asia are cropped views of that same public-domain dataset. India scenes, thumbnails and the landing hero now use the same embedded Natural Earth geometry. No hand-drawn country approximations remain. Natural Earth is low-resolution cartographic data, not a legal/political boundary authority; disputed borders follow the source data and are not a political endorsement.

World uses equirectangular projection: x=(lon+180)/360, y=(90-lat)/180. Regional bounds [west,south,east,north]: India [66,5,98,39], Middle East [25,10,65,43], Africa [-20,-36,55,38], Europe [-25,32,50,72], Asia [25,-10,180,78]. Globe uses an original orthographic projection and hemisphere clipping. World ring longitudes are unwrapped at the antimeridian; globe rings are densified and projected to the visible hemisphere/horizon. India uses the Natural Earth country feature (numeric ID 356), with nearby countries including Sri Lanka, and an aspect-preserving local transform centered at 82°E/22°N (27 canvas pixels per latitude degree and longitude scaled by cos(22°)).

The custom decoder and projection functions need no map library. The included MP4 muxer is vendored source, not a runtime platform dependency. Source version and license notices are embedded in the HTML and reproduced below.

## Scene JSON v1: the core contract

A project is plain UTF-8 JSON. The same validated project and time render the same frame within a given browser/font environment; fonts and GPU/encoder output can differ between devices. The renderer is shared by editor, live preview, gallery and export. There is no proprietary binary project format.

Top level:
- version: 1.
- name: project name.
- theme: background, land, accent, text as #RRGGBB colors shared by every scene.
- scenes: an ordered array. Playback concatenates scene durations, without inter-scene transitions.

| Scene field | Values / semantics |
| --- | --- |
| id, name | Local identifier and display name; valid unique IDs are preserved, invalid/duplicate IDs replaced. |
| duration | 1–120 seconds. |
| map | world, globe, india, middleeast, africa, europe, asia, arabia, levant, persia, mesopotamia. |
| region | none, india, all. Filled highlighted land. |
| locations | Array of {name, lon, lat, label}. Degrees: lon -180…180, lat -90…90. |
| route | {style, points}; points are ordered [lon,lat] pairs. style: solid, dashed, glowing, gradient, animated. |
| camera | {start:{lon,lat,zoom}, end:{lon,lat,zoom}, easing}. easing: cinematic, linear, out. |
| overlays | {title, meaning, stat:{label,from,to,suffix}}. Empty stat label hides the card. |
| extras | {quote, attribution, chapter, lowerThird, badge, timeline, comparison, expansion}. |
| particles | none, dust, stars, snow, rain, embers, clouds. |
| timing | Keys route, pins, title, meaning, stat, region, particles, extras; each {start,duration}. |

All timing values are seconds relative to the scene. start: 0–120, reveal duration: 0.05–120. Values beyond the scene end are clipped. Reveals remain visible after their duration. Pins reveal in array order, route progress is distributed over segments, stat counters ease from from to to, camera spans the whole scene. Additional documentary overlays share extras reveal timing.

extras.badge is none/pin/spark/book. extras.timeline is an array of {year,text}, max six. extras.comparison is null or {left,right}, each side {name,value,suffix,map}, where map is world/europe/africa/asia/middleeast. extras.expansion enables the four-stage region reveal. Extra fields are optional on import; older v1 projects receive defaults. Import validates data and builds a fresh safe project object (never executes imported code or HTML).

Limits: 30 scenes, 50 locations per scene, 150 route points per scene, 25 MB JSON import, colors #RRGGBB. Projects stay in memory and localStorage until exported; browsers may clear storage. Valid unique imported IDs are preserved; invalid or duplicate IDs are replaced.

### Complete valid project example

```json
{
  "version": 1,
  "name": "A portable documentary",
  "theme": {
    "background": "#090d14",
    "land": "#1b252d",
    "accent": "#ff353f",
    "text": "#f4f6f9"
  },
  "scenes": [
    {
      "id": "example-1",
      "name": "Opening journey",
      "duration": 6,
      "map": "world",
      "region": "none",
      "locations": [
        {
          "name": "Lisbon",
          "lon": -9,
          "lat": 39,
          "label": "DEPARTURE"
        },
        {
          "name": "Delhi",
          "lon": 77,
          "lat": 29,
          "label": "ARRIVAL"
        }
      ],
      "route": {
        "style": "glowing",
        "points": [
          [
            -9,
            39
          ],
          [
            35,
            34
          ],
          [
            77,
            29
          ]
        ]
      },
      "camera": {
        "start": {
          "lon": 0,
          "lat": 0,
          "zoom": 1
        },
        "end": {
          "lon": 10,
          "lat": 5,
          "zoom": 1.1
        },
        "easing": "cinematic"
      },
      "overlays": {
        "title": "A world of stories",
        "meaning": "JOURNEY / a new perspective",
        "stat": {
          "label": "",
          "from": 0,
          "to": 100,
          "suffix": ""
        }
      },
      "extras": {
        "quote": "",
        "attribution": "",
        "chapter": "CHAPTER 01",
        "lowerThird": "",
        "badge": "none",
        "timeline": [],
        "comparison": null,
        "expansion": false
      },
      "particles": "dust",
      "timing": {
        "route": {
          "start": 0.5,
          "duration": 3
        },
        "pins": {
          "start": 0.3,
          "duration": 2
        },
        "title": {
          "start": 0,
          "duration": 1
        },
        "meaning": {
          "start": 1,
          "duration": 1
        },
        "stat": {
          "start": 1,
          "duration": 3
        },
        "region": {
          "start": 0,
          "duration": 2
        },
        "particles": {
          "start": 0,
          "duration": 1
        },
        "extras": {
          "start": 0.5,
          "duration": 1.5
        }
      }
    }
  ]
}
```

## Optional future AI integration (never required)

window.MapMotionEngine exposes getProject() (deep clone), loadProject(raw) (validated import), and renderAt(seconds). An optional planner can exchange this portable JSON. The core does not import a planner, need an AI API key, or call any remote endpoint. A future add-on must be separately opted into and must not gate editing/export. Busy renderer calls are rejected during playback/export.

## Run / move / deploy

index.html contains the complete application, vector map data, CSS and vendored muxer. Realistic scenes additionally use the same-directory natural-earth-ii-50m.png. Copy it unchanged to any static host; no hardcoded hosting origin. Realistic scenes lazy-load natural-earth-ii-50m.png from the same directory. GitHub Pages is configured from main / root today, but is not required by the code. No package install is needed. System fonts are used. Opening locally works where the browser exposes required APIs; video encoders generally require a secure context (HTTPS or a local trusted context). JSON editing and rendering remain available without WebCodecs.

## Source credits and licenses

Natural Earth map data is public domain. Distribution used: world-atlas 2.0.2 countries-110m.json, https://github.com/topojson/world-atlas and https://www.naturalearthdata.com/about/terms-of-use/ .

### world-atlas 2.0.2 — ISC

Copyright 2013-2019 Michael Bostock

Permission to use, copy, modify, and/or distribute this software for any purpose
with or without fee is hereby granted, provided that the above copyright notice
and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND
FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS
OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER
TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF
THIS SOFTWARE.

### mp4-muxer 5.2.2 — MIT

Source: https://github.com/Vanilagy/mp4-muxer (embedded build pinned to 5.2.2).

MIT License

Copyright (c) 2023 Vanilagy

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

The editor/projection code and art direction are authored for this project. All map geometry, including the SVG hero, is derived from Natural Earth. No third-party runtime requests are made.


## Phase 2 — optional planning, narration and captions

The core studio works without AI, API keys or network services. The optional planner accepts a user-chosen OpenAI-compatible chat-completions endpoint and model. It calls that endpoint directly using the visitor’s own key only when Generate is clicked. Endpoints must allow CORS. No shared key or proxy is shipped. Remember settings stores the visitor key only in browser localStorage, separate from project JSON. Forget saved key removes it. Never use Remember on shared devices. Provider fees/rate limits apply only to this optional module.

The schema-constrained prompt supplies Scene JSON and an embedded 455-place Natural Earth subset with source Urdu/Hindi variants and rounded coordinates (not a comprehensive geocoder). Known city names get offline coordinates; unknowns are flagged for human verification. Draft scenes remain unapplied until individually checked and accepted. Review JSON is editable. Apply validates finite coordinates/routes/counters/schema, clamps scene timings and limits timeline events to six. Always verify factual claims and disputed boundaries. No provider request was made during testing because no visitor key was supplied.

### Narration and audio

Select a scene; enter narration and choose English, Hindi, Urdu or Arabic. Enable offline narration for preview, or test the selected voice. Only voices marked `localService` are used; installed OS voice packs determine language availability. There is no remote-voice fallback. Browser text-to-speech is preview-only and cannot be captured into the export. Imported recordings are the portable alternative.

Import an audio file under 8 MB. It begins at project time zero, is previewed alongside the animation, and is embedded in portable JSON as `audio: {name, data: "data:audio/...;base64,...", volume: 1}`. JSON import limit is 25 MB. Browser localStorage may fill for large audio projects: keep a JSON export. History keeps up to 200 changes. Snapshots share the imported audio object instead of duplicating its base64 data; autosave is debounced by 250 ms.

Deterministic MP4 export checks `AudioEncoder.isConfigSupported` for AAC before decoding and muxing imported audio. Supported recordings are decoded/resampled to 48 kHz stereo and trimmed to project duration. Audio export is capped at ten minutes for memory safety. If AAC/decoding is unavailable, output is video-only and the UI explicitly says so. WebM fallback currently exports video-only, even when an audio recording is attached. The recording stays in JSON. H.264/AAC availability is browser-dependent, not universal.

### Multilingual timed captions

Each scene can contain `narration: {text, language, voice}` and `captions: [{text, language, start, end}]`. Language values: `en`, `hi`, `ur`, `ar`. Up to 30 cues per scene. Times are seconds relative to that scene. The UI edits the first cue and preserves other cues; use JSON to author additional cues. Caption start/end is clamped to scene duration. Urdu/Arabic use RTL direction and right alignment; Hindi uses system Devanagari fonts. Text and other overlays also have automatic RTL detection. Fonts must exist on the visitor’s system; no font service is called. Captions render directly into exported frames.

### Accessibility and performance

Native labeled form controls and keyboard buttons support tab navigation. Planner status is an accessible live status region; every generated scene has an individually labeled editor and acceptance checkbox. Preview pauses offscreen; reduced-motion is respected. Maximum 30 scenes × 120 seconds; video frames are encoded sequentially with backpressure rather than accumulated as images. Cancel export for large projects; output size still grows with duration. Optional planner Cancel aborts the network request (90 second timeout). No AI calls are required for manual work.

## Roadmap upgrades

- Four additional editable, explicitly illustrative starters: Hijra Journey, Empire Timeline, Trade Route Story and Campaign Timeline. Replace chronology, labels and statistics with researched content.
- Geographic crops: Arabia, Levant, Persia and Mesopotamia, in addition to world/globe, India, Middle East, Africa, Europe and Asia. All map artwork uses embedded Natural Earth geometry. These crops are not reconstructed historical borders.
- 455 offline place entries with rounded coordinates; 448 include source Urdu/Hindi name variants. Derived from Natural Earth 50m populated places (public domain): https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_50m_populated_places.geojson . Names/coordinates are approximate and require editorial review.
- Six-step Studio tour, 13-project gallery, optional nearest-place click snapping within 3 degrees, scene-relative timing controls and 200-step undo/redo. Autosave is local and can fail on browser quota; export JSON as a backup.
- 720p/1080p/1440p export at 30 fps; 4/8/16 Mbps quality controls, custom filename, progress and estimated remaining time. The composition surface is 1920×1080 in landscape or 1080×1920 in portrait. Export scales to the selected resolution; 1440p adds pixels, not map-source detail.
- Native WebCodecs H.264 support is checked for the exact dimensions/bitrate. MP4 encoding is deterministic; WebM compatibility mode records in real time and is video-only. Keep the tab and preview visible for WebM. Availability is browser-dependent.
- Installed offline voice picker with language labels. Per-scene narration estimates a speaking rate, starts at scene boundaries and is cancelled at scene end; preview controls pause/resume/stop speech. TTS is never included in export. Import recorded narration for exact timing and AAC export where supported.
- Skip link, visible focus rings, ARIA status/field labels, keyboard map editing, reduced-motion effects, malformed JSON rejection and bounded timing. Arrow keys move the keyboard placement cursor, Shift accelerates, Enter places using the chosen click mode. Coordinates remain editable as text.

## Feature tutorials

### Build and direct a scene
Choose a template, select a scene, and edit map/duration first. Add pins or route points with canvas clicks or coordinate fields. Camera start/end longitude, latitude and zoom define the move; choose linear, cinematic or out easing. Layer start and duration are scene-relative seconds. Scene duration is 1–120 seconds, at most 30 scenes.

### Layer a documentary
Combine title, meaning banner, stat counter, quote/attribution, chapter, timeline events, comparison cards, badges and lower-third text. Atmosphere supports dust/stars/snow/rain/embers/clouds. Themes offer presets and custom colors. Preview before exporting: the editing frame shows the completed scene. All template numbers and chronology are illustrative.

### Keep work portable
Ctrl/Cmd+S exports JSON; Ctrl/Cmd+D duplicates; Ctrl/Cmd+Z undoes; Ctrl/Cmd+Shift+Z redoes. Space toggles playback outside text fields. JSON is the editable source; videos are not re-editable projects. Importing replaces the current project. Audio data URLs make projects larger. No project or audio is uploaded by the editor.

### Optional AI walkthrough
The app needs no key to work. Choose a provider independently and review its pricing/privacy terms. Obtain a key from that provider's own account dashboard; paste it only into the optional panel. Supply its HTTPS OpenAI-compatible chat-completions endpoint and exact model ID. It must support JSON responses AND browser CORS for the studio origin. Protocol compatibility alone is insufficient; no provider is guaranteed and many hosted APIs disallow browser calls.

Only Generate sends the story and offline place list directly to that endpoint, potentially incurring provider charges. There is no shared key or proxy. Remember stores settings/key in this browser's localStorage only; Forget removes them. Keys never enter Scene JSON or this repository. Do not remember keys on shared devices. Review each generated scene's JSON, unknown places, routes, chronology and stats. Accept individually before Apply replaces the project. Validation is structural, not fact-checking. Never disable browser security to work around CORS. No paid AI request was used to test the app.

## Scene JSON cookbook

Export any starter for a complete valid version-1 document. The following are fragments to merge into that document, not standalone imports.

### A glowing journey

```json
{
  "route": {"style":"glowing","points":[[39.83,21.42],[39.61,24.47]]},
  "locations": [
    {"name":"Departure","lon":39.83,"lat":21.42,"label":"STAGE 1"},
    {"name":"Arrival","lon":39.61,"lat":24.47,"label":"STAGE 2"}
  ]
}
```

### A timed Urdu caption and narration

```json
{
  "captions":[{"text":"دنیا کی کہانی","language":"ur","start":0,"end":4}],
  "narration":{"text":"A journey begins.","language":"en","voice":""}
}
```

Empty voice selects a matching installed offline voice. Voice names vary by operating system. For Hindi use language hi; Arabic ar; English en. The UI edits the first caption cue, while JSON can contain up to 30.

### Camera and timing

```json
{
  "camera":{"start":{"lon":45,"lat":25,"zoom":1},"end":{"lon":42,"lat":24,"zoom":1.5},"easing":"cinematic"},
  "timing":{"route":{"start":0.5,"duration":3}}
}
```

Retain the other timing keys from a starter. Timing is clamped within the scene; coordinates must be finite, longitude −180…180, latitude −90…90 and zoom 1…5. Invalid enums/colors/coordinates/counts are rejected.

## Measured performance and test limits

A 21-scene, 630-frame 1080p test improved from 48.0 to 44.5 seconds after caching flat map paths. 120 renderer calls improved from 242.5 to 23.6 ms. A 2 MB audio-history serialization benchmark improved from 42.6 to 1.7 ms for 60 snapshots. These are environment-specific measurements, not speed guarantees. JavaScript heap was not reduced in the observed runs; encoded output and audio still consume memory.

AAC encoding, installed voice languages and H.264 support depend on the browser/OS. This test environment lacked AAC encoding and non-English offline voices. Canvas screenshots may be blank in automated capture; validate the downloaded video separately. AI provider calls require the visitor's own endpoint/key and were not exercised with a paid service.

## Final roadmap verification — 29 November 2026

In the earlier 12-template pass, all starters loaded, rendered at fixed sample times, and passed JSON serialization/validation round trips on the deployed app. Scene add/duplicate/reorder/delete and undo/redo passed with normal browser event timing. All five route styles and six particle modes rendered without exceptions; Urdu, Arabic and Hindi caption strings passed renderer tests. Desktop and 390px iframe layout checks found no horizontal overflow.

Fresh downloadable samples: a 4-second 720p deterministic H.264 MP4 Globe Opener (3,897,147 bytes) and a forced MediaRecorder WebM. Independent video inspection confirmed globe rotation, no visible clipping in that sample, route/text/watermark and decodable non-black WebM frames. This is not a guarantee of every browser codec.

Final correction: legacy in-app help said 60 undo snapshots; corrected to the implemented 200. The earlier 21-scene performance results above remain environment-specific. AAC encoding was unavailable; video-only fallback is explicit. Hindi/Urdu installed speech voices, exact audible narration sync, real screen-reader speech and paid AI endpoint calls remain unverified in this environment. Automated canvas screenshots can appear black although saved video renders correctly.


## Milestone 11 — export and whole-studio audit (2026-11-30)

The memory fixture was newly defined because the historical 21-scene project was not available: alternate the two Journey Story scenes 21 times, set each duration to 1 second, validate, export at 1080p/30fps/8Mbps without audio (630 frames). Sample performance.memory.usedJSHeapSize every 10ms. No forced GC; these are JS heap samples, not total browser/GPU/Blob memory.

| Three repeated runs | Peak JS heap, decimal MB | Export seconds |
| --- | --- | --- |
| Original in-memory muxing | 31.26, 131.26, 215.85 | 12.6431, 12.5404, 12.6311 |
| Incremental Blob muxing | 32.86, 29.54, 31.57 | 12.5921, 12.6561, 12.6257 |

Streaming runs preceded the paired original runs; GC/order affect peaks. A separate first-run baseline was 32.31MB/12.448s versus the scratch-copy prototype 31.74MB/12.2703s. The prior 120.1MB/44.5s environment was not reproduced, so these results do not establish an exact reduction from that historical peak. Repeated exports show substantially less JS-heap growth with incremental muxing; single-run improvement is modest. The complete movie still occupies browser-managed storage.

For this fixture the encoded H.264 media payload was byte-for-byte identical (20,476,558 bytes). The new container is 8 bytes larger, moves moov metadata to the end, and is not fast-start. Browser decode verified 21 seconds at 1920x1080 and a seek to 20.9 seconds.

That earlier pass covered the then-twelve templates, 30-scene editing and 31-scene rejection, single/empty projects, zoom limits, route/overlay/caption editing, invalid-caption atomicity, persistence, undo boundaries, mobile layout and export control locking. Long unbroken overlay tokens are wrapped and ellipsized; long titles have a two-line budget. Shortening a scene clamps timings/captions. JSON import accepts a UTF-8 BOM, reports missing structures clearly, and replaces duplicate IDs. No new runtime dependency or remote map asset was added.

Environment exclusions remain: AAC-in-MP4, audible Hindi/Urdu TTS, real AI-provider requests and screen-reader speech. Device-specific font rendering, native/GPU memory and sustained thermal performance require device testing.
Final polished-code fixture: 32.85 MB sampled JS heap and 13.4406 seconds for 21 scenes/630 frames (single run). UI MP4 download was visually verified with map art, route, pins and titles. Thirty-scene synchronous load/edit measured 1.6/0.8 ms; preview first animation frame 26.1 ms; one 30,449-character autosave write 0.1 ms. Refresh restoration, 200 undo/redo boundaries and local WAV import/removal passed. These observations are not device-wide guarantees.


## Milestone 12 — colorful map explainers

### Distance and shape overlays

Section **08 / Distance & shape scale** adds a luminous great-circle line or bracket between editable longitude/latitude endpoints. Haversine runs locally with mean Earth radius 6,371.0088 km; labels show rounded kilometers and miles (1 mile = 1.609344 km). Endpoint distance is not road, coastline or border length. Appearance shares Extras start/reveal duration.

Side-by-side comparison uses embedded Natural Earth country polygons, editable labels and a common kilometers-per-pixel factor. Each country uses a locally centered azimuthal equidistant projection: radial distances from its projection center are true; shape edges can distort. This is not an equal-area projection or survey measurement. North/south endpoint labels use haversine. The left silhouette uses the red accent for emphasis.

```json
{"distance":{"a":[-69.5,-17.5],"b":[-67.3,-55.5],"style":"bracket"},"shapeCompare":{"left":"Chile","right":"India","leftLabel":"CHILE","rightLabel":"INDIA"},"baseMap":"realistic"}
```
These are optional fields inside scene.extras, not a complete project. Export template 13 for a full editable example.

### Land, Water and greenery

Theme offers **Edutainment / Vibrant blue** and **Edutainment / Earth & teal**, alongside the original four palettes. Template 13 defaults vibrant; all other twelve starters default documentary red. Any project can switch themes. Land & Water provides Water, Land base and Land highland/dry tone controls, plus Lush Green and Natural Earthy presets. These are project-wide, live-editable, undoable Scene JSON values. `theme.water` and `theme.highland` are #RRGGBB colors; `theme.mapStyle` is plain, vibrant or earth. Older v1 files receive defaults.

Stylized greenery uses a green-to-earth decorative gradient clipped to Natural Earth polygons, not inferred elevation, vegetation or desert data. Realistic mode keeps the raster’s natural land/water colors and actual shaded-relief appearance, unaffected by these tint controls.

### Realistic Natural Earth base

Scene land map in section 08 selects vector or realistic. **natural-earth-ii-50m.png** is **2048 × 1024, 2,713,112 bytes**. It derives from Natural Earth II 50m shaded relief and water, version 3.2.0, source TIFF 10800 × 5400. The 88,903,451-byte official ZIP was decoded locally; a 4×4 average downsample was further normalized when saved. Smaller resolution improves loading/export memory but loses fine terrain detail at strong zoom. It is idealized natural land cover and bathymetry, not live or commercial satellite imagery.

Source: https://www.naturalearthdata.com/downloads/50m-raster-data/50m-natural-earth-2/
Download: https://naturalearth.s3.amazonaws.com/50m_raster/NE2_50M_SR_W.zip
Natural Earth data is public domain: https://www.naturalearthdata.com/about/terms-of-use/

The raster lazy-loads only when a realistic scene is rendered, from the same repo/directory; no CDN/tiles/map service. MP4 waits for it before encoding. Flat world/regional/India maps use their existing projection and camera with vector outlines, pins, routes and annotations above the image. Rotating globe deliberately falls back to vector; the UI states this limitation. Generalized 110m outlines can differ from raster coasts. Keep the PNG beside index.html when moving the site; vector-only use still needs just the HTML.

### Verification on November 30, 2026

- All 13 starters validated, serialized and rendered at start/mid/end after the final renderer update. Haversine check: one equatorial degree = 111.1950802335329 km; invalid endpoints rejected.
- Editor smoke passed scene name/duration/title edits, distance coordinates/style, country/label selection, greenery, live Water edit and undo/redo, Scene JSON field preservation, duplicate/reorder/delete and preview pause/stop.
- Live 390px iframe: new distance/country controls and Land & Water fit; document scroll width equals client width (375 CSS px after the scrollbar). Fixed an initially overflowing cookbook paragraph.
- Exported the final five-scene template end to end: H.264 MP4, 1920×1080,30fps,22seconds,660frames,4Mbps setting,10,843,192 bytes. Downloaded-file visual inspection confirmed realistic relief zoom with pin and route,4,230km/2,628mi bracket,red Chile/yellow India comparison,animated yellow route on red Africa,and closing. No black frames or clipped/unreadable labels detected. The first 8Mbps demo exceeded the task download limit,so the delivered 1080p demo uses4Mbps.
- Fixed invisible red-on-red expansion route by using a contrasting yellow route over expansion scenes. Fixed missing initial mounting of section08.
- Static resource audit: no new script/CDN/font/tile dependencies; realistic PNG is requested from the same origin. AI remains optional and user-key-only; no provider call or purchase was made.
- Not attempted: AAC audio-in-MP4,Hindi/Urdu audible TTS,real AI calls or screen-reader speech audits. Realistic-globe fallback,projection distortion and compressed-raster tradeoffs are documented above.

## Narration sync timeline — December 1, 2026

Import a voice recording under **AI / Audio / Captions** (up to 8 MB), then open the collapsible **Narration sync / audio timeline** in the studio. Multi-channel waveform peaks are decoded entirely locally with Web Audio `decodeAudioData`. No library, upload, waveform service, font, or runtime network dependency is added. An unsupported recording produces a decode warning; timing controls remain available.

### Precise starts and listening workflow

- Scene blocks and waveform use one seconds scale spanning the longer of the recording and scene sequence. Warnings explain a silent visual tail or audio truncated at project end; audio import does not automatically fit scene lengths.
- Click/tap the waveform to preview audio and visuals from that position. Or move the **Playhead** slider (seek only) and press **Preview from playhead**. Imported-audio preview follows the media clock. A silent tail remains seekable and resumable after the recording ends. Pause/Resume and Stop retain their usual behavior; leaving the canvas/tab pauses preview.
- Pause to edit. Drag a pink boundary, or choose a scene and enter its absolute **Scene start (seconds)** to 0.01s precision. Focus a boundary and use Left/Right (0.01s), or Shift+Left/Right (0.1s). Escape or pointer cancellation rolls an unfinished drag back.
- A boundary changes only its two neighboring durations; their combined duration and overall project length stay fixed. Each scene stays within the existing 1–120s bounds. The first scene always starts at zero. Values outside the feasible interval are clamped and the applied value is shown.
- Captions scale proportionally with their resized scene, including full-scene cues; later captions remain scene-relative. Element reveal timings are clamped within their scene.
- Undo/Redo restores completed timing edits. JSON and local autosave preserve updated scene `duration` values; absolute starts are cumulative rather than redundant fields that could disagree. Export/import retains timings. Peaks are regenerated from embedded audio, not stored in JSON.
- On a 390px screen, scroll the timeline horizontally or use the stacked scene picker and numeric entry. Collapse the panel when not needed.

### Verification scope

The narration-sync pass checks the thirteen templates, editor timing/captions and JSON, undo/redo, imported WAV decoding, phone-width layout and a complete video-only MP4 export. Listening accuracy on the owner's device remains the final check. AAC audio-in-MP4, audible Hindi/Urdu TTS, screen-reader speech audits and real AI-provider calls are deliberately not attempted in this environment.


## Record TTS to narration — experimental (December 1, 2026)

Browser speech preview is not itself an exportable audio track. This feature offers a small, permission-based way to turn locally installed TTS into an **auditionable recording**, where the OS/browser can capture that output. It is deliberately experimental: hearing speech from the speakers does **not** prove that the shared tab contains it. For premium Hindi/Urdu geography or Islamic-content narration, a carefully recorded human voice remains the dependable quality path. Pronunciation of names, Arabic phrases and religious quotations needs human review; no voice quality comparison was audible in this development environment.

### Workflow

1. Stop preview/export. Under **AI / Audio / Captions**, enter and apply each scene's narration text, language and local voice. The new **Installed Hindi / Urdu voices and setup guide** lists local voices exposed by the browser. Missing matching voices stop capture rather than silently substituting another language or a network voice.
2. Choose **This tab audio (try first)**, then **Record project TTS narration**. In the browser's sharing picker choose **this engine tab**, enable **Share tab audio**, and approve. The app cannot silently select a tab or bypass permission. Choosing a different tab can capture unrelated audio, so inspect the picker carefully.
3. If tab capture is silent, try **Entire screen + system audio (if offered)**. System TTS may be outside the tab mixer. System audio support depends on the OS/browser and is not guaranteed. System capture records **all computer sounds**: close private media/calls and silence notifications first. No screen video is saved by this feature, but screen-sharing permission is required to obtain the audio stream.
4. Keep the engine visible and the shared tab unmuted; do not play other media. There is no capture-to-speakers monitoring loop. Recording speaks the full scene sequence on its existing schedule; empty scenes remain silent and speech is stopped at scene boundaries. Shorten text or lengthen scenes if words are clipped. Startup latency and voice duration can vary; rate estimation is not word alignment.
5. The audio-only WebM/Opus result is decoded locally. Empty/undecodable/silent audio is rejected. A non-silent signal could still be another sound, **not narration**. Listen in the review player for actual speech, pronunciation, missing words, echo and alignment, then explicitly choose **Use reviewed recording as narration**. Previous imported audio is kept until then. Cancel, early stop-sharing, hidden engine, capture errors or changed project discard the result rather than replacing audio.
6. The result uses the existing embedded project audio and waveform timeline. Export Scene JSON to keep it. Capture is capped at **8 MB / 10 minutes**; existing scene-duration limits still apply. Leading/trailing and between-scene silence is not trimmed, preserving the project time origin and scene offsets. Check the waveform against scene starts after capture.
7. **MP4 narration requires AAC encoding support.** If AAC is unavailable, MP4 may be video-only. Enable **Use WebM compatibility mode (real-time, imported audio included)** in the studio to preserve narration as Opus audio instead. Keep the studio/canvas visible throughout real-time WebM export. Existing codec support and export warnings remain authoritative.

No microphone is requested, no voice/model assets are downloaded, no audio is uploaded, and no new runtime dependency or external request is added by this feature. Display video tracks are retained only for the sharing session and stopped with all audio tracks on cleanup. The recorded file contains only the audio track. Browser permission is requested on each attempt.

### Device and voice notes

- Target: **desktop Chrome / Edge over HTTPS**. The capture API's presence alone does not promise audio or TTS capture. System-audio availability differs across Windows, macOS and Linux. Neither tab TTS capture nor a system-audio option has been established for every platform.
- **Chrome on Android does not support display capture**, so this recording route is not an Android solution. Local speech preview and importing an independently recorded narration remain available where supported. Other mobile browsers are not claimed as supported.
- Windows: Settings → Time & language → Speech → Add voices, or Language & region → Language options → Speech. Android: Accessibility or General management → Text-to-speech output → preferred engine → install voice data. Download Hindi/Urdu offline data if offered, restart the browser, then refresh the installed-voice list. Menus, language packs and browser exposure vary; an installed OS voice, especially Urdu, may still be unavailable to browser speech. Installation is outside this app and may need an OS download. Only voices flagged local by the browser are used.
- Audio cannot be heard in this development environment. Availability checks are not pronunciation/quality certification. Use the owner's device and headphones/speakers for final approval; avoid loudspeaker-to-microphone loopback because it introduces room noise and echo.

### Research and choice

| Path | Evidence and tradeoff | Decision |
| --- | --- | --- |
| Native browser speech | The Web Speech synthesis interfaces expose controls, utterances, voices and events, not PCM, an AudioNode or a MediaStream. Web Audio cannot directly connect to this speech output. | Keep local preview; no claim of direct speech export. |
| Display-audio capture + browser recording | A user-selected display stream may include audio. Desktop Chrome exposes tab/system sharing controls, but audio is optional and source/OS dependent. Nothing in those controls guarantees that system TTS enters the tab mixer. | Added as a tiny experimental convenience, with validation, explicit audition and imported-voice fallback. |
| Piper neural WASM | Current Piper engine is GPL-3.0; archived rhasspy/piper was MIT. Hindi and Urdu voices exist, but each voice's own card matters. Hindi Pratham medium model: 63,516,050 bytes plus 4,970-byte config; its card cites a CC-BY-NC-SA dataset. Urdu Fasih medium v2 model: 64,832,023 bytes plus 3,237-byte config, card MIT. One example WASM phonemizer distribution totals 18,833,175 bytes before ONNX runtime/model. Those two models plus that phonemizer alone exceed 147 MB, excluding runtime/configs. | Not bundled: substantial mobile/download/memory cost and per-voice license review. No unsupported claim that neural quality is worse than a human or installed system voice. |
| eSpeak NG / Emscripten | GPL-3.0-or-later, supports Hindi and Urdu. Upstream describes clear formant speech as less natural/smooth than larger recorded-speech synthesizers. One full Emscripten distribution has 603,777-byte JS and 19,099,765-byte language data; a reduced build could differ. | Not bundled for the premium narration bar; no listening test was performed. |
| Other browser built-ins | Canvas/WebCodecs export can mix already-decoded audio but cannot manufacture native speech PCM. Microphone capture can record a human, not directly intercept system TTS; acoustic loopback is a poor quality fallback. Extension-only capture APIs would require an extension rather than these static files. | Keep external human recording/import as the robust fallback. |

A self-hosted WASM engine could be lazy-loaded from this repository and work without a remote inference service once all assets are available locally. That is technically viable, not forbidden by static hosting. The exact complete Piper WASM + ONNX runtime bundle, performance and audible Hindi/Urdu quality were **not** established; the measured files above are examples/lower bounds, not a complete shipping bundle size. No third-party model, engine or license obligations were added to this app.

Primary/reference sources inspected December 1, 2026:

- Web Speech synthesis API / IDL: https://webaudio.github.io/web-speech-api/#tts-section
- Chrome display-sharing controls and source hints: https://developer.chrome.com/docs/web-platform/screen-sharing-controls
- Browser compatibility data: https://github.com/mdn/browser-compat-data/blob/main/api/MediaDevices.json
- Piper current engine/license: https://github.com/OHF-Voice/piper1-gpl ; archived engine: https://github.com/rhasspy/piper
- Hindi voice card: https://huggingface.co/rhasspy/piper-voices/blob/main/hi/hi_IN/pratham/medium/MODEL_CARD
- Hindi file sizes: https://huggingface.co/api/models/rhasspy/piper-voices/tree/main/hi/hi_IN/pratham/medium
- Urdu voice card: https://huggingface.co/rhasspy/piper-voices/blob/main/ur/ur_PK/fasih/medium/MODEL_CARD
- Urdu file sizes: https://huggingface.co/api/models/rhasspy/piper-voices/tree/main/ur/ur_PK/fasih/medium
- Example WASM phonemizer files: https://github.com/diffusionstudio/piper-wasm/tree/main/build
- eSpeak design/license: https://github.com/espeak-ng/espeak-ng ; languages: https://github.com/espeak-ng/espeak-ng/blob/master/docs/languages.md
- Example Emscripten distribution: https://github.com/echogarden-project/espeak-ng-emscripten

### Verification boundary

The shipped UI/guide and same-origin-only resource loading were checked live. All thirteen template factories loaded and rendered at time zero in the editor test. The new panel was inspected in an **isolated 390px UI preview**, not a full live-phone audit. The test browser exposed three English local voices, no Hindi/Urdu voices; the guide reported that correctly.

Actual display capture was withheld by this browser context, so the real sharing picker, actual OS TTS capture, timing and audible output remain **unverified**. A substituted synthetic 440 Hz MediaStream (not screen capture, not speech) exercised recording → local WebM decode → review → attach → waveform. Mock tests confirmed denial/no-audio/missing-voice handling and rejection of silence, project changes and cancellation without a review candidate. These tests establish plumbing, not speech quality or successful native TTS capture.

A complete 1920×1080 WebM compatibility export preserved the synthetic narration as Opus: exported audio decoded to two channels with nonzero PCM. A separate MP4 completed video-only because AAC was unavailable here. No audible listening, Hindi/Urdu pronunciation certification, real AI-provider request or purchase was performed. Final device check: use a short non-sensitive two-scene script, try tab then system audio if offered, audition it, attach it, export with a supported audio codec and listen to the downloaded video before relying on this workflow.
