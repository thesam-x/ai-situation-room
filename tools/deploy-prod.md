# Deploying AI Situation Room to production (Vercel connector)

Deploy to your Vercel project and team. Site: https://ai-situation-room.vercel.app.
Canonical source: the root of this repository. No secrets belong in this file or in any deploy payload.

Scheduled routine refreshes (markets + labs) deploy straight to production (approved by Sam, Nov 11, 2026).
Feature/design changes go to a preview first (omit `target`) and wait for Sam's yes.

## The rule that matters

**Every deployment is the FULL file set from `manifest.json` (currently 36 files, including every `api/` file and `api/_markets.json`). Never a partial set.**
A Vercel deployment contains only the files listed in that one request. It does not inherit files from the previous deployment.
A deploy without `api/_markets.json` breaks Markets; a deploy with only `api/_markets.json` serves a blank site.
That is exactly what happened on Nov 12, 2026 at 9 PM (one deployment had 28 files, another had 1).

## Why upload-by-sha (and how to send big files)

Do not inline file contents in `create_deployment`. Upload each file once with the connector's `upload_file`, then reference it by `sha` + `size`.
Large files (`api/_markets.json` ≈ 70 KB → ≈ 94 KB base64, `data/ai-data.js` ≈ 130 KB) do NOT have to be pasted into the tool call:
`CallDynamicTool` replaces any string argument whose whole value is `$file:/absolute/path` with that file's contents.
`build-manifest.py` already writes each file's base64 to `/tmp/asr-upload/<path with / → __>.b64` (no newline), so `requestBody` can point at it.

## Steps

1. **Check estimates, then build** (from `site-tw`):
   ```bash
   node tools/check-estimates.js --strict                  # MUST exit 0: no open 3-month estimate may be past its window (ET). Exit 1 = fix the data first, do not deploy.
   python3 tools/stamp-updated-at.py                        # after any data change (markets script already does this)
   python3 tools/build-manifest.py --src . --out /tmp/asr-upload
   ```
   Check the last line says `files=` the expected count (36 since visitor analytics added analytics.js; or the expected count if files were added on purpose) and that
   `api/_markets.json`, `data/site-meta.js`, `data/ai-data.js`, `index.html`, `style.css` are in `/tmp/asr-upload/manifest.json`.
   Note the current production deployment id first (`list_deployments`, projectId `ai-situation-room`, newest `target: production` that is serving the alias). That is the rollback target.

2. **Upload every file in the manifest** with `user-Vercel` → `upload_file` (idempotent; already-known shas return immediately):
   ```json
   {"slug": "YOUR_VERCEL_TEAM_SLUG",
    "xVercelDigest": "<sha from manifest>",
    "contentLength": <size from manifest>,
    "requestBody": "$file:/tmp/asr-upload/api___markets.json.b64"}
   ```
   One call per manifest entry, `requestBody` = `"$file:" + entry.b64`. Calls can run in parallel. Any non-OK reply → stop (do not deploy).

3. **Create the deployment** with `create_deployment`, listing ALL manifest entries as `{file, sha, size}` (no `data`):
   ```json
   {"slug": "YOUR_VERCEL_TEAM_SLUG", "forceNew": "1", "skipAutoDetectionConfirmation": "1",
    "requestBody": {"name": "ai-situation-room", "project": "ai-situation-room", "target": "production",
      "files": [ {"file": "LICENSE", "sha": "…", "size": 34975}, "… every manifest entry …" ],
      "projectSettings": {"framework": null, "buildCommand": null, "installCommand": null, "outputDirectory": null}}}
   ```
   Build the `files` array straight from the manifest, e.g. `python3 -c "import json;print(json.dumps([{k:f[k] for k in ('file','sha','size')} for f in json.load(open('/tmp/asr-upload/manifest.json'))]))"`.
   If Vercel answers `missing_files`, upload the listed shas (step 2) and repeat step 3. Never "fix" it by dropping files.
   For a preview, leave `target` out (`"preview"` is rejected).

4. **Wait for READY**: `get_deployment` (idOrUrl = new id, slug) until `readyState` is `READY` (ERROR/CANCELED = failed).
   Confirm with `list_deployment_files` that `src/` holds the full set (36 files incl. `api/_markets.json`) and `out/api` has the 7 lambdas.

5. **Verify on the public site** (cache-bust with `?ts=`):
   - `GET /` → 200, and the HTML/JS still loads the v1.7 design (`style.css`, `theme.js`).
   - `GET /data/site-meta.js` → 200 and `updatedAtLabel` equals the local `data/site-meta.js`.
   - `GET /releases.js` → 200.
   - `GET /api/markets-status` → 200 and `asOf` equals local `data/markets.js` (`tools/daily-markets-deploy.sh --verify-only` does this).
   - Optional: screenshot `/` at 1280 px to confirm the header shows `v1.7 · Updated <label>`.
   Only after all checks pass is the run done.

6. **If anything in step 4–5 fails: roll back** with `request_promote` (or `request_rollback`) to the deployment id noted in step 1,
   re-run the step 5 checks against it, and report the failure. Do not leave a broken deployment serving production.

## Don'ts
- Don't inline large files or split the set across several deployments.
- Don't put tokens/keys in commands, files, or messages. The connector handles auth; `daily-markets-deploy.sh`'s REST path needs a `VERCEL_TOKEN` that the routine does not have, so routine runs use `--no-deploy` + this procedure.
- Don't touch env vars, GitHub, or release notes as part of a routine deploy.
