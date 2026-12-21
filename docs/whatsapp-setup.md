# WhatsApp Cloud API setup (owner checklist)

## Webhook

- **Callback URL:** `https://spice-route-six.vercel.app/api/whatsapp/webhook`
- **Verify token:** the value of `WHATSAPP_VERIFY_TOKEN` (already set in Vercel and `.env.local`). Meta only needs the same value once during verification.
- In Meta App Dashboard → **WhatsApp → Configuration → Webhook**:
  1. Click *Edit*, paste the callback URL above.
  2. Paste the verify token value, click *Verify and save* (our GET handler responds to the challenge).
  3. Under *Webhook fields*, **Subscribe to the `messages` field** (required for inbound messages and delivery statuses).

## Security

- Every POST is verified with `X-Hub-Signature-256` (HMAC-SHA256 of the raw body) using `META_APP_SECRET`.
  - `META_APP_SECRET` is already set in Vercel. Find it in Meta App Dashboard → **App Settings → Basic → App secret**.
  - If the signature is missing/invalid the webhook returns 401 and the message is not processed.

## Access token

- `WHATSAPP_ACCESS_TOKEN` must be a **permanent System User token** (not a temporary test token):
  1. Meta App Dashboard → **Business Settings → System Users** → create/select an admin System User.
  2. *Add Assets* → add the WhatsApp app with full control.
  3. *Generate Token* → select the WhatsApp app → scopes: `whatsapp_business_messaging`, `whatsapp_business_management` → never-expiring.
  4. Paste the value **only in Vercel** (Environment Variables → Production) and in `.env.local` locally. Never in chat, screenshots, or git.
- `WHATSAPP_PHONE_NUMBER_ID` is the numeric ID of the business phone number (WhatsApp → API Setup).

## Message window

- Replies to a customer are free-form **only within 24 hours of the customer's last message**.
- Outside that window, only approved **template messages** can be sent (see `docs/whatsapp-templates.md`).

## Test

1. Send a WhatsApp text from your phone to the business number.
2. The agent should reply (menu/price questions) — check Vercel function logs for `[agent]` or `[whatsapp]` lines if not.
3. In admin, the order appears under Orders after the customer confirms in chat.
