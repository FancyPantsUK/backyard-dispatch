# "Hear it" — verified timestamped links

Every "Hear it" link opens the published YouTube video at the second the quoted passage begins. The data lives in `content/editions/<n>/hear.json`, keyed by the quote id (`Q-…`), scoreboard call id (`SB-…`) or thesis id (`TT-…`) used in the MDX.

```json
"SB-001-03": {"programme": "talk-005", "t": 1921, "status": "verified", "line": "P2-053",
              "timeline_start": 1922.52, "caption_onset": 1922.46, "verified": "…", "note": "…"}
```

- `programme` must be a key in `app/lib/programmes.ts`; only entries with a `url` (released, PUBLIC in the station's release ledger) ever render a link. Members-only and station-only programmes render "members on demand" / "on the station".
- `status: "verified"` with `t` renders **Hear it · mm:ss** and appends YouTube's `t=<seconds>s`. Anything else renders a plain episode link labelled "from the start". Never set `verified` without the check below.
- `t` is the first spoken word of the passage minus about half a second, floored. For a passage of several lines, `t` is the first line.

## How a timestamp is verified (no paid services)

1. Find the line id in the production timeline of the exact master behind the upload; confirm from the publishing ledger that nothing was prepended to the upload (otherwise add the offset and re-verify).
2. Take the first-word onset from the package's word-level captions.
3. Extract audio from the ledger-recorded upload at `t` (ffmpeg) and transcribe offline (whisper.cpp); the opening words must match the quotation. Widen the window if the transcript truncates.
4. Record line id, timeline start, onset, `t`, and the evidence in `hear.json`; keep the verification table in the station's audit folder.

The method and its proposed place in the station's governed memory are described in the Living Station discovery folder, Supplement E (verified recording references). The Dispatch does not keep its own intelligence system; `hear.json` is a projection.
