# HappyWan API Starter Kit — Python, Node.js & cURL (by BeatAPI)

[![Powered by BeatAPI](https://img.shields.io/badge/Powered%20by-BeatAPI-1258ff?style=flat-square)](https://beatapi.io/happywan-api)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)


Zero-dependency **Python 3**, **Node.js 20+**, and **cURL** starter examples plus a local cost estimator for calling **HappyWan** (`happywan`) through BeatAPI's unified gateway (`POST https://api.beatapi.io/v1/videos/tasks`).

- **Live Model Page & Playground:** [beatapi.io/happywan-api](https://beatapi.io/happywan-api)
- **All BeatAPI Models:** [beatapi.io/models](https://beatapi.io/models)
- **Get an API Key:** [beatapi.io/dashboard/api-keys](https://beatapi.io/dashboard/api-keys)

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
export BEATAPI_API_KEY=sk-your-beatapi-key

# Estimate cost locally (no API key required)
node scripts/estimate-cost.mjs 10

# Run with Node.js 20+ (zero dependencies)
node node/quickstart.mjs

# Or run with Python 3 (zero dependencies)
python3 python/client.py
```

## Related BeatAPI Projects

- **Live BeatAPI Model Page:** [beatapi.io/happywan-api](https://beatapi.io/happywan-api)
- **150+ HappyWan Prompts Gallery:** [beatapi.io/happywan-prompts](https://beatapi.io/happywan-prompts)
- **BeatAPI/awesome-happywan-prompts:** [github.com/BeatAPI/awesome-happywan-prompts](https://github.com/BeatAPI/awesome-happywan-prompts)
- **MCP Server (Claude / Cursor / Glama):** [BeatAPI/happywan-mcp](https://github.com/BeatAPI/happywan-mcp)
- **ComfyUI Custom Nodes:** [BeatAPI/happywan-comfyui](https://github.com/BeatAPI/happywan-comfyui)
- **n8n Community Node:** [BeatAPI/n8n-nodes-happywan](https://github.com/BeatAPI/n8n-nodes-happywan)
- **BeatAPI CLI & SDK:** [BeatAPI/beatapi-cli](https://github.com/BeatAPI/beatapi-cli) · [BeatAPI/beatapi-skill](https://github.com/BeatAPI/beatapi-skill)

## License

MIT — see [LICENSE](LICENSE).
