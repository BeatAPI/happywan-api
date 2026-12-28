# beatapi-happywan

Python client for the [HappyWan API](https://beatapi.io/happywan-api) on BeatAPI. Call HappyWan video generation endpoints from Python scripts and services with one `BEATAPI_API_KEY`.

Check request schemas in the [HappyWan API Documentation](https://beatapi.io/docs/api-reference/video-api/happywan), browse ready-to-adapt prompts in the [HappyWan Prompt Gallery](https://beatapi.io/happywan-prompts), and check live pay-as-you-go rates on [BeatAPI Pricing](https://beatapi.io/pricing).

## Installation

```bash
python -m pip install beatapi-happywan
export BEATAPI_API_KEY="your-api-key"
```

## Python

```python
from beatapi_happywan import create_task, wait_for_task

task = create_task({
    "model": "happywan",
    "prompt": "Slow tracking shot across sunlit cedar cliffs.",
    "duration": 5,
    "resolution": "720p",
    "aspect_ratio": "16:9"
})
print(task["id"])
print(wait_for_task(task["id"]))
```

## CLI

Omit `--wait` to return the submitted task immediately.

```bash
beatapi-happywan --wait '{"prompt":"Slow tracking shot across sunlit cedar cliffs.","duration":5,"resolution":"720p","aspect_ratio":"16:9"}'
```

## Pricing snapshot

480p, 720p and 1080p cost $0.0353, $0.0706 and $0.1412 per second respectively.

## Resources

- **Model Page**: [HappyWan API](https://beatapi.io/happywan-api)
- **Pricing**: [BeatAPI Pricing](https://beatapi.io/pricing)
- **API Reference**: [HappyWan API Documentation](https://beatapi.io/docs/api-reference/video-api/happywan)
- **Prompt Examples**: [HappyWan Prompt Gallery](https://beatapi.io/happywan-prompts)
- **Repository**: [BeatAPI/happywan-api on GitHub](https://github.com/BeatAPI/happywan-api)
- **Issues**: [BeatAPI/happywan-api issues](https://github.com/BeatAPI/happywan-api/issues)
