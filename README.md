# HappyWan / Black Falcon API — Python, Node.js & cURL Client + Examples (by BeatAPI)

[![CI](https://github.com/BeatAPI/happywan-api/actions/workflows/ci.yml/badge.svg)](https://github.com/BeatAPI/happywan-api/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/BeatAPI/happywan-api?style=flat-square&color=1258ff)](https://github.com/BeatAPI/happywan-api/releases)
[![Powered by BeatAPI](https://img.shields.io/badge/Powered%20by-BeatAPI-1258ff?style=flat-square)](https://beatapi.io/happywan-api)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-Zero-22c55e?style=flat-square)](https://github.com/BeatAPI/happywan-api)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)


Zero-dependency **Python 3**, **Node.js 20+**, and **cURL** starter kit plus a local USD cost estimator for calling **HappyWan / Black Falcon** (`happywan`) through BeatAPI's unified REST gateway (`POST https://api.beatapi.io/v1/videos/tasks`).

- **Live Model Page & Playground:** [beatapi.io/happywan-api](https://beatapi.io/happywan-api)
- **All BeatAPI Models:** [beatapi.io/models](https://beatapi.io/models)
- **Get a BeatAPI API Key:** [beatapi.io/dashboard/api-keys](https://beatapi.io/dashboard/api-keys)

## Architecture

```mermaid
flowchart LR
  A["Python / Node.js / cURL App"] --> B["BeatAPI HappyWan Starter Client"]
  B -->|"Optional local media"| C["POST /v1/files"]
  C -->|"Public HTTPS URL"| B
  B -->|"Idempotency-Key + model=happywan"| D["POST /v1/videos/tasks"]
  D -->|"task_id"| E["Poll GET /v1/tasks/{id}"]
  E -->|"succeeded"| F["MP4 Video URL + Usage Receipt"]
  E -->|"failed / moderated"| G["100% Automatic Refund"]
```

## Included Files & Examples

- [`python/client.py`](python/client.py) — Reusable zero-dependency Python 3 client (`create_task`, `wait_for_task`).
- [`examples/text_to_video.py`](examples/text_to_video.py) — Text-to-video generation + polling.
- [`examples/image_to_video.py`](examples/image_to_video.py) — Animate a first frame into video.
- [`examples/reference_to_video.py`](examples/reference_to_video.py) — Reference-guided video generation.
- [`node/quickstart.mjs`](node/quickstart.mjs) & [`node/poll.mjs`](node/poll.mjs) — Zero-dependency Node.js 20+ ESM scripts.
- [`curl/examples.sh`](curl/examples.sh) — Direct REST cURL commands with `Idempotency-Key`.
- [`scripts/estimate-cost.mjs`](scripts/estimate-cost.mjs) — Offline USD cost estimator (no API key needed).

## Why Use BeatAPI for HappyWan?

| Capability | BeatAPI (`happywan`) | Typical Third-Party Wrappers |
| --- | --- | --- |
| **Verified Pay-As-You-Go Rates** | 480p: **$0.0353**/s · 720p: **$0.0706**/s · 1080p: **$0.1412**/s | Often marked up or bundled into expiring credits |
| **Pricing Benchmark** | Alibaba official list: $0.0441 / $0.0882 / $0.1765 per sec | Opaque credit multipliers |
| **Failed / Moderated Jobs** | **100% automatic refund** to balance | Frequently non-refundable |
| **Idempotency & Retries** | Native `Idempotency-Key` header prevents duplicate charges | Rare or manual |
| **Unified Multi-Model Gateway** | One Bearer key unlocks video, image, audio, and LLM routes on `api.beatapi.io` | Separate keys & schemas per vendor |
| **Zero-Code Day-0 Upgrade** | Override `BEATAPI_MODEL` when next-gen model ID ships | Hardcoded routes require rewrites |

## Verified Live BeatAPI Pricing

| Tier | BeatAPI Rate | Notes |
| --- | --- | --- |
| `480p` | **$0.0353** / second | $0.2824 per 8s clip (20% off Alibaba list) |
| `720p` | **$0.0706** / second | $0.5648 per 8s clip (20% off Alibaba list) |
| `1080p` | **$0.1412** / second | $1.1296 per 8s clip (20% off Alibaba list) |

## Quick Start

```bash
git clone https://github.com/BeatAPI/happywan-api.git
cd happywan-api
cp .env.example .env
export BEATAPI_API_KEY=sk-your-beatapi-key

# 1. Estimate exact USD cost locally (zero API key needed)
node scripts/estimate-cost.mjs 10

# 2. Run zero-dependency Node.js 20+ example
node node/quickstart.mjs

# 3. Or run zero-dependency Python 3 examples
python3 examples/text_to_video.py
```

## Inline Examples

### Python 3 (Zero External Packages)

```python
from python.client import create_task, wait_for_task

task = create_task({
    "model": "happywan",
    "prompt": "Golden-hour drone shot sweeping over emerald coastal cliffs, natural ocean waves.",
    "duration": 5,
    "resolution": "720p",
    "aspect_ratio": "16:9",
})
result = wait_for_task(task["id"])
print(result["output"]["url"])
```

### cURL (Create & Poll)

```bash
# Submit task
curl -sS -X POST "https://api.beatapi.io/v1/videos/tasks" \
  -H "Authorization: Bearer $BEATAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{
    "model": "happywan",
    "prompt": "Tracking shot through a sunlit bamboo grove, crisp wind audio.",
    "duration": 5,
    "resolution": "720p",
    "aspect_ratio": "16:9"
  }'

# Poll result
curl -sS "https://api.beatapi.io/v1/tasks/TASK_ID" \
  -H "Authorization: Bearer $BEATAPI_API_KEY"
```

## Request Parameters & Switching Models

| Parameter | Type | Live Values / Limits | Notes |
| --- | --- | --- | --- |
| `model` | `string` | `happywan` | Defaults to `happywan`; override via `BEATAPI_MODEL`. |
| `prompt` | `string` | 1–20,000 chars | Scene, camera motion, lighting, and sound direction. |
| `duration` | `integer` | 4–45 seconds | Whole seconds billed only on succeeded tasks. |
| `resolution` | `string` | `480p`, `720p`, `1080p` | Controls per-second pricing tier. |
| `aspect_ratio` | `string` | `16:9`, `9:16`, `1:1`, `4:3`, `3:4`, `21:9`, `adaptive` | Optional framing override. |
| `images` | `string[]` | Up to 2 HTTPS URLs | First frame (and optional last frame) for image-to-video. |
| `reference_images` / `reference_videos` / `reference_audios` | `string[]` | Up to 50 img · 10 vid · 10 aud | Cite in prompt as `@image1, @video1, @audio1`. |

To switch models—including moving to a new release on Day 0 without touching code—override `BEATAPI_MODEL`:

```bash
BEATAPI_MODEL=happywan python3 examples/text_to_video.py
```

## Live Gateway Contract & Practical Notes

- **Gateway Base URL:** `https://api.beatapi.io`
- **Create Task Endpoint:** `POST /v1/videos/tasks`
- **Task Status Endpoint:** `GET /v1/tasks/{task_id}`
- **Media Upload Endpoint:** `POST /v1/files` (raw binary body + exact `Content-Type` + explicit `Content-Length`)
- **Default Live Model:** `happywan` (selectable live models: `happywan`)
- Supports 4–45 second single-pass clips and up to 70 omni-modal references (50 images + 10 videos + 10 audio files).
- Audio references must be paired with at least one visual reference (`reference_images` or `reference_videos`).
- Built-in `task_type: "edit"` and `task_type: "extend"` run on the same `POST /v1/videos/tasks` endpoint.
- Requires a funded USD balance on BeatAPI (signup welcome credits do not cover HappyWan).

## Troubleshooting & HTTP Status Codes

| HTTP Status | Meaning | How to Fix |
| --- | --- | --- |
| `401 Unauthorized` | Missing or invalid `BEATAPI_API_KEY` | Generate or rotate your Bearer key at [beatapi.io/dashboard/api-keys](https://beatapi.io/dashboard/api-keys). |
| `402 Payment Required` | Insufficient USD balance for selected tier | Top up your BeatAPI balance; failed jobs are refunded automatically. |
| `413 / 415` | Upload file exceeds size limit or unsupported MIME | Keep images/audio ≤ 50 MB and videos ≤ 100 MB; send raw bytes with exact `Content-Type` & `Content-Length`. |
| `422 Unprocessable Entity` | Parameter outside live model contract | Verify resolution, aspect ratio, duration, and reference counts against the live model spec. |
| `429 Too Many Requests` | Short-term burst rate limit hit | Respect `Retry-After` and reuse the same `Idempotency-Key` when retrying safely. |
| `status: "failed"` | Upstream render or safety check failed | Inspect `task.error.message`; BeatAPI automatically refunds failed tasks. |

## Frequently Asked Questions (FAQ)

### 1. Is HappyWan live on BeatAPI right now?
Yes. `happywan` is live in production on BeatAPI (`POST /v1/videos/tasks`) at 20% below Alibaba Cloud list rates with pay-as-you-go billing.

### 2. How much does it cost to run HappyWan via BeatAPI?
480p $0.0353/s · 720p $0.0706/s · 1080p $0.1412/s (20% off Alibaba official list). There is no monthly seat subscription—you only pay for succeeded output seconds.

### 3. How do I switch models when a new HappyWan model ID launches?
Set `BEATAPI_MODEL=<new-model-id>` (or pass the `model` parameter directly in your API starter kit). Because BeatAPI normalizes `POST /v1/videos/tasks` and `GET /v1/tasks/{task_id}`, your integration keeps working without rewriting request or polling logic.

### 4. Does this support reference images, videos, audio, and watermark-free output?
Yes. Live `happywan` accepts up to **50 reference images**, **10 reference videos**, and **10 audio files** (@image1, @video1, @audio1) with resolutions up to **1080p** and clean watermark-free MP4 output.

### 5. Do I get charged if a generation fails or hits content moderation?
No. BeatAPI automatically refunds 100% of the task charge when a job ends in `failed` or `canceled` status, and every `POST` request includes an `Idempotency-Key` to prevent duplicate billing on network retries.

### 6. Do I need to install third-party SDKs to run the Python or Node.js examples?
No. Both the Python 3 scripts (`urllib.request`) and Node.js 20+ scripts (native `fetch`) use zero external packages, so you can clone the repo and run them immediately.

## Running Tests

```bash
python3 -m unittest discover -s tests -v
node --test tests/test_estimator.mjs
bash -n curl/examples.sh
```

## Related BeatAPI Projects

- **Live BeatAPI Model Page & Playground:** [beatapi.io/happywan-api](https://beatapi.io/happywan-api)
- **150+ HappyWan Prompts Gallery:** [beatapi.io/happywan-prompts](https://beatapi.io/happywan-prompts)
- **BeatAPI/awesome-happywan-prompts:** [github.com/BeatAPI/awesome-happywan-prompts](https://github.com/BeatAPI/awesome-happywan-prompts)
- **MCP Server (Claude / Cursor / Glama):** [BeatAPI/happywan-mcp](https://github.com/BeatAPI/happywan-mcp)
- **ComfyUI Custom Nodes:** [BeatAPI/happywan-comfyui](https://github.com/BeatAPI/happywan-comfyui)
- **n8n Community Node:** [BeatAPI/n8n-nodes-happywan](https://github.com/BeatAPI/n8n-nodes-happywan)
- **BeatAPI CLI & Agent Skill:** [BeatAPI/beatapi-cli](https://github.com/BeatAPI/beatapi-cli) · [BeatAPI/beatapi-skill](https://github.com/BeatAPI/beatapi-skill)

## License

MIT — see [LICENSE](LICENSE).
