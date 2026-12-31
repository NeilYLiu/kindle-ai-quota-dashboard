window.DASH_DATA = {
  "updatedAt": "2027-01-01T05:16:13.130+08:00",
  "weather": {
    "ok": true,
    "description": "局部多云",
    "iconKey": "cloudy",
    "tempC": 3,
    "feelsLikeC": -2,
    "humidity": 64,
    "windKph": 21,
    "windDir": "北西北风",
    "place": "Pootung",
    "observedAt": "2027-01-01T05:05:42.838+08:00",
    "fetchedAt": "2027-01-01T05:16:13.130+08:00",
    "error": null
  },
  "quote": {
    "text": "把无人走过的路，踩成后来人的近路。",
    "source": "示例"
  },
  "sources": {
    "claude": {
      "ok": true,
      "label": "Claude · 本机",
      "windows": [
        {
          "name": "5小时",
          "usedPct": 20,
          "resetAt": "2026-10-10T23:19:59.615+08:00"
        },
        {
          "name": "7天",
          "usedPct": 14,
          "resetAt": "2026-10-12T20:59:59.615+08:00"
        },
        {
          "name": "Fable",
          "usedPct": 4,
          "resetAt": "2026-10-12T20:59:59.615+08:00"
        }
      ],
      "fetchedAt": "2026-10-10T20:45:20.704+08:00",
      "error": "钥匙串与凭据文件都不可用（详情见本机 stderr）",
      "stale": true,
      "lastAttemptAt": "2027-01-01T05:16:07.329+08:00"
    },
    "codex": {
      "ok": true,
      "label": "Codex · 本机",
      "windows": [
        {
          "name": "周",
          "usedPct": 36,
          "resetAt": "2027-01-06T09:40:24.000+08:00"
        }
      ],
      "fetchedAt": "2027-01-01T05:05:42.931+08:00",
      "error": "Codex 额度采集失败（详情见本机 stderr）",
      "stale": true,
      "lastAttemptAt": "2027-01-01T05:16:07.350+08:00"
    },
    "claude84": {
      "ok": true,
      "label": "Claude · 84",
      "windows": [
        {
          "name": "5小时",
          "usedPct": 20,
          "resetAt": "2026-10-10T23:19:59.772+08:00"
        },
        {
          "name": "7天",
          "usedPct": 14,
          "resetAt": "2026-10-12T20:59:59.772+08:00"
        }
      ],
      "fetchedAt": "2026-10-10T20:45:20.778+08:00",
      "error": "凭据已过期，需要在这台机器上重新登录 Claude",
      "stale": true,
      "lastAttemptAt": "2027-01-01T05:16:07.351+08:00"
    },
    "claude72": {
      "ok": true,
      "label": "Claude · 72",
      "windows": [
        {
          "name": "7天",
          "usedPct": 54,
          "resetAt": "2027-01-03T20:00:00.000+08:00"
        }
      ],
      "fetchedAt": "2027-01-01T05:05:42.934+08:00",
      "error": "请求用量接口失败（网络或超时）",
      "stale": true,
      "lastAttemptAt": "2027-01-01T05:16:07.352+08:00"
    }
  },
  "providerTypes": {
    "claude": "claude",
    "codex": "codex",
    "claude84": "claude-remote",
    "claude72": "claude-remote"
  }
};
