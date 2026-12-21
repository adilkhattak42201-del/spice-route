# Phone Call AI Agent — Design Only (DISABLED)

> **Status: not implemented, intentionally disabled.** This document is a design
> sketch only. No telephony service is connected, no code path exists, and
> `restaurant_settings.phone_call_enabled` defaults to `false`. Do not enable
> any paid service without the owner's explicit approval.

## Idea

A customer calls the restaurant's phone number. An AI voice agent answers,
understands the order (Urdu / English / Roman Urdu), repeats it back, gets
explicit confirmation, and then creates a real order through the **same**
server-side engine the website and WhatsApp agent already use.

## How it would plug into the existing code (no rebuild)

The core rule of this project is that the AI never decides prices, totals, or
saves orders by itself. That logic already lives in two places and must be
reused as-is:

- `lib/orders/engine.ts` — `calculateOrder()` and `placeOrder()`:
  - all prices come from the DB, totals are computed server-side;
  - coupons are re-validated on the server;
  - `payment_method` is validated (only `cod` today);
  - a `source` field already exists (`"phone"` is one of the allowed values —
    a call agent would simply pass `source: "phone"`).
- `lib/agent/tools.ts` — the Gemini function-calling tools
  (`getMenu`, `calculateOrder`, `placeOrder`, `getOrderStatus`, `escalate`).
  A phone agent would reuse the exact same tool set; only the *transport*
  changes (audio in/out instead of WhatsApp text).

So the only genuinely new pieces would be the audio pipeline around the brain:

```
PSTN call → Telephony provider → media stream (audio)
  → Speech-to-Text (Urdu/English)
  → lib/agent/brain.ts (same handleIncomingMessage, same tools)
  → Text-to-Speech → media stream → caller
```

## Paid services that would be required

| Layer | Purpose | Examples (check current pricing before any decision) |
|---|---|---|
| Telephony provider | Pakistani phone number, inbound call handling, media streams | Twilio Voice, Vonage, Plivo, local providers |
| Speech-to-text | Transcribe caller audio (Urdu support matters) | Google STT, Deepgram, OpenAI Whisper API, Gemini audio input |
| Text-to-speech | Speak the reply naturally | Google TTS, ElevenLabs, provider built-in voices |
| Hosting/relay | WebSocket bridging between telephony and STT/TTS streams | existing Vercel may not suit long-lived streams; a small VM may be needed |

**Costs are recurring per-minute/per-character and change often.** Before
enabling anything, the owner must check the provider's current pricing page
and estimate monthly cost at realistic call volumes.

## Safety rules that must stay (already enforced elsewhere)

- The agent never states a total by itself — every total comes from
  `calculateOrder`.
- An order is saved only after the caller **explicitly confirms** (the same
  rule as the WhatsApp agent).
- A human hand-off (`escalate`) must always be available.
- `phone_call_enabled` stays `false` in `restaurant_settings` until the owner
  explicitly turns it on after approving costs.
