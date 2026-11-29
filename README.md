# Map Motion Engine

A local-first, cinematic documentary map studio. Plain static HTML, CSS and JavaScript: no build step, no backend, no required API keys, no runtime CDN/font/map requests and no required account. Hosting is replaceable. Download index.html and use it on another static host unchanged, or open it locally in a capable browser.

**Studio:** https://shkshair-create.github.io/map-motion-engine/

## Quick start

1. Open the studio and choose a live template card or the starter selector. Loading a template replaces the project, so export JSON first to keep earlier edits.
2. Select a scene. Edit its map, locations, route, camera, titles, stats, atmosphere and timing in the numbered property sections. Editing displays the completed scene.
3. Select a canvas click mode to add route points or location pins. Longitude/latitude inputs and the route textarea provide keyboard precision.
4. Play project to see every scene in order. Pause/Resume preserves time; Stop resets to the edited scene. Preview pauses when offscreen or the tab is hidden.
5. Export video, then use the download link. Always export Scene JSON as your portable editable backup.

## Eight editable templates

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
- Undo/redo: up to 60 in-memory project snapshots. Autosave uses browser localStorage and restores the project on next visit. Storage can be blocked/cleared; JSON is the backup.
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

The primary path is deterministic Canvas 2D rendering at fixed timestamps i/30, using VideoFrame + VideoEncoder to encode H.264 and an embedded MP4 muxer. Runtime preflight calls VideoEncoder.isConfigSupported for actual AVC configurations, rather than assuming API presence means codec support. Target: **1920×1080, 30 fps, 8 Mbps**, video-only unless imported audio passes AAC support checks, with a small Map Motion Engine watermark in each frame.

When H.264/WebCodecs is unavailable, or encoding fails at runtime, the app uses **MediaRecorder WebM** (VP9/VP8 as supported). The UI clearly announces this. MP4 is not universal. The fallback records in real time at a 30 fps target; actual pacing depends on browser/device load. Keep the canvas and tab visible for WebM; leaving them stops to a labeled partial file. Stop cancels offline MP4 without downloading an incomplete MP4, or finishes a partial WebM. The final download link remains available after automatic download is attempted.

No cloud renderer, remote transcoder or FFmpeg.wasm is used. Offline MP4 buffers the movie in memory; long projects on low-memory devices should be exported in shorter sections. Codec support is a browser/OS capability, not a service quota. Recent desktop Chromium is a good starting point; other browsers may use the fallback or lack recording support.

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
| id, name | Local identifier and display name; import regenerates IDs. |
| duration | 1–120 seconds. |
| map | world, globe, india, middleeast, africa, europe, asia. |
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

Limits: 30 scenes, 50 locations per scene, 150 route points per scene, 25 MB JSON import, colors #RRGGBB. Projects stay in memory and localStorage until exported; browsers may clear storage. Imported IDs are regenerated, so semantic project roundtrips preserve content but not IDs.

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

index.html contains the complete application, map data, CSS and vendored muxer. Copy it unchanged to any static host; no hardcoded hosting origin or runtime path fetches. GitHub Pages is configured from main / root today, but is not required by the code. No package install is needed. System fonts are used. Opening locally works where the browser exposes required APIs; video encoders generally require a secure context (HTTPS or a local trusted context). JSON editing and rendering remain available without WebCodecs.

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

The schema-constrained prompt supplies Scene JSON and a bundled, original curated gazetteer of 63 major cities (rounded public factual coordinates, not a comprehensive geocoder). Known city names get offline coordinates; unknowns are flagged for human verification. Draft scenes remain unapplied until individually checked and accepted. Review JSON is editable. Apply validates finite coordinates/routes/counters/schema, clamps scene timings and limits timeline events to six. Always verify factual claims and disputed boundaries. No provider request was made during testing because no visitor key was supplied.

### Narration and audio

Select a scene; enter narration and choose English, Hindi, Urdu or Arabic. Enable offline narration for preview, or test the selected voice. Only voices marked `localService` are used; installed OS voice packs determine language availability. There is no remote-voice fallback. Browser text-to-speech is preview-only and cannot be captured into the export. Imported recordings are the portable alternative.

Import an audio file under 8 MB. It begins at project time zero, is previewed alongside the animation, and is embedded in portable JSON as `audio: {name, data: "data:audio/...;base64,...", volume: 1}`. JSON import limit is 25 MB. Browser localStorage may fill for large audio projects: keep a JSON export. History uses at most five snapshots when audio is attached (60 without audio).

Deterministic MP4 export checks `AudioEncoder.isConfigSupported` for AAC before decoding and muxing imported audio. Supported recordings are decoded/resampled to 48 kHz stereo and trimmed to project duration. Audio export is capped at ten minutes for memory safety. If AAC/decoding is unavailable, output is video-only and the UI explicitly says so. WebM fallback currently exports video-only, even when an audio recording is attached. The recording stays in JSON. H.264/AAC availability is browser-dependent, not universal.

### Multilingual timed captions

Each scene can contain `narration: {text, language}` and `captions: [{text, language, start, end}]`. Language values: `en`, `hi`, `ur`, `ar`. Up to 30 cues per scene. Times are seconds relative to that scene. The UI edits the first cue and preserves other cues; use JSON to author additional cues. Caption start/end is clamped to scene duration. Urdu/Arabic use RTL direction and right alignment; Hindi uses system Devanagari fonts. Text and other overlays also have automatic RTL detection. Fonts must exist on the visitor’s system; no font service is called. Captions render directly into exported frames.

### Accessibility and performance

Native labeled form controls and keyboard buttons support tab navigation. Planner status is an accessible live status region; every generated scene has an individually labeled editor and acceptance checkbox. Preview pauses offscreen; reduced-motion is respected. Maximum 30 scenes × 120 seconds; video frames are encoded sequentially with backpressure rather than accumulated as images. Cancel export for large projects; output size still grows with duration. Optional planner Cancel aborts the network request (90 second timeout). No AI calls are required for manual work.
