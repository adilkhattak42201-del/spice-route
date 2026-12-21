# n8n Setup — Spice Route Automation Layer (optional)

n8n ek **optional** automation layer hai. Spice Route bina n8n ke poora
chalta hai (webhook, agent, notifications sab Next.js mein built-in hain).
n8n tab kaam aata hai jab aap ko extra automation chahiye — reminders,
follow-ups, ya kisi aur system se WhatsApp messages trigger karna.

> Aap ka signup / billing aap khud karein — ye repo koi paid service connect
> nahi karta.

## 1. n8n account

- n8n Cloud signup khud karein: https://n8n.io
  (ya apne server par self-host karein).

## 2. Environment variables (n8n mein)

n8n Cloud: **Settings → Variables** (ya self-hosted: apne n8n env / `.env`).

| Variable | Value |
|---|---|
| `SPICE_ROUTE_BASE_URL` | `https://spice-route-six.vercel.app` |
| `ORDER_API_SECRET` | **wahi value** jo Vercel + `.env.local` mein hai (kabhi JSON file ya chat mein paste na karein) |

Workflows ke andar sirf `$env.SPICE_ROUTE_BASE_URL` aur
`$env.ORDER_API_SECRET` use hota hai — koi secret JSON files mein nahi hai.

## 3. Workflows import karna

1. n8n dashboard → **Workflows → Import from file**.
2. Import karein:
   - `n8n/wf-02-whatsapp-text-agent.json` — WhatsApp Cloud API webhook ko
     Spice Route ke `/api/whatsapp/webhook` tak forward karta hai (tab use
     karein agar aap n8n ko Meta webhook ka entry point banana chahein).
   - `n8n/wf-07-status-notify.json` — external system se customer ko status
     message bhejne ke liye: workflow ka webhook URL call karein with
     `POST {"phone": "923XXXXXXXXX", "text": "...", "waMessageId": "..."}`.
     Message same agent/order engine se jata hai (totals, coupon, dedupe sab
     server-side enforce hote hain).
3. Import ke baad workflow **inactive** hota hai — env variables set karne ke
   baad hi **Activate** karein.

## 4. Meta credentials n8n mein (wf-02 ke liye)

Agar aap Meta webhook ko n8n ke through route karte hain:

1. n8n → **Credentials → Add credential → WhatsApp Cloud API** (ya HTTP
   Header Auth, jo workflow use kare).
2. Values Meta developer dashboard se lein:
   - **Phone number ID** → Meta → WhatsApp → API Setup
   - **Access token** → permanent **System User token** (Meta Business
     settings se; kabhi expire hone wala temp token na lein)
3. Token sirf n8n credentials mein save karein — kabhi repo, chat ya JSON
   mein nahi.
4. Meta App Dashboard → WhatsApp → **Configuration**:
   - Callback URL: aap ka n8n webhook URL (wf-02 import karne par milta hai)
   - Verify token: aap ka `WHATSAPP_VERIFY_TOKEN` value
   - Subscribe karein **"messages"** field ko.

> Default (recommended) setup mein Meta webhook **seedha** Spice Route ko
> point karta hai — `https://spice-route-six.vercel.app/api/whatsapp/webhook`
> — aur n8n ki zaroorat hi nahi. Details: `docs/whatsapp-setup.md`.

## 5. Test

- wf-07 ke webhook URL par `POST {"phone": "923000000001", "text": "hello"}`,
  expected: `{"ok": true, "reply": "..."}` (reply agent se).
- Ghalat `ORDER_API_SECRET` par: `401 Unauthorized` — ye sahi behavior hai.
