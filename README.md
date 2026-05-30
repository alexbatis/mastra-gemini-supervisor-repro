# mastra-gemini-supervisor-repro

## Reproduction steps

1. `bun install`
2. create .env.local and set env variables:
    - OPENROUTER_API_KEY (required for reproduction)
    - GOOGLE_API_KEY (optional - demonstrates that it works when using google directly)
    - AI_GATEWAY_API_KEY (optional - demonstrates that it works when using vercel ai gateway)
3. `bun start`

## Testing different providers

specify provider ('google' | 'vercel' | 'openrouter') to the getModel function here:

```typescript
const model = getModel('openrouter')
```

```typescript
const model = getModel('google')
```

```typescript
const model = getModel('vercel')
```
