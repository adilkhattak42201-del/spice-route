# Launch Checklist — Owner Steps (in order)

Ye list top se bottom follow karein. Har step ke baad agla step asaan ho jata
hai. Is repo mein koi secret nahi hai — sab values Vercel aur Meta dashboards
mein khud set hoti hain.

## 1. Vercel redeploy

- Vercel dashboard → spice-route project → **Deployments → Redeploy**
  (Production).
- Environment variables Production mein set hon (names `.env.example` mein
  hain; values aap ke paas hain):
  `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`,
  `SUPABASE_SERVICE_ROLE_KEY`, `GEMINI_API_KEY`, `ORDER_API_SECRET`,
  `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_ACCESS_TOKEN`,
  `WHATSAPP_VERIFY_TOKEN`, `META_APP_SECRET`.
- Deploy hone ke baad https://spice-route-six.vercel.app/admin →
  **WhatsApp Status** page kholein — sab vars "SET" dikhne chahiye.

## 2. Meta URLs (App ID 1855530382334236)

Meta App Dashboard → Settings → Basic (ya WhatsApp → Configuration):

- **Privacy Policy URL:** `https://spice-route-six.vercel.app/privacy`
- **Terms of Service URL:** `https://spice-route-six.vercel.app/terms`
- **Data deletion instructions URL:**
  `https://spice-route-six.vercel.app/data-deletion`
- App icon: `public/icon-1024.png` upload karein.

## 3. Webhook setup (Meta → WhatsApp → Configuration)

- **Callback URL:** `https://spice-route-six.vercel.app/api/whatsapp/webhook`
- **Verify token:** `WHATSAPP_VERIFY_TOKEN` ki wahi value jo Vercel mein hai.
- **Subscribe to fields:** `messages` (sirf ye — delivery/read statuses khud
  handle ho jate hain).
- Verify par 200 aana chahiye (Vercel logs mein GET 200 dikhega).

## 4. WhatsApp business number

- Meta → WhatsApp → API Setup: business number confirm karein. Test number
  pehle test ke liye theek hai, lekin **Go Live ke liye real business
  number** add karna zaroori hai (customer sirf usi par message karega).
- Owner khud: permanent **System User access token** Meta Business settings
  se banayein aur Vercel mein set karein (kabhi chat/repo mein na lein).

## 5. Go Live

- Meta App Dashboard → top bar: App Mode **Development → Live**.
- Privacy policy, terms, data-deletion URLs abhi se live hain — review ke
  liye ready.

## 6. WhatsApp text test (app publish hone ke baad)

1. Business number par WhatsApp se message karein: `hello` ya
   `2 zinger burger chahiye`.
2. Agent reply aana chahiye; order confirm karne par order code mile ga.
3. Admin → Orders mein order dikhe; status change karne par customer ko
   WhatsApp status message jaye.
4. `out_for_delivery` status par customer ko **tracking link** mile
   (`/track/...`) — khol kar status aur rider name check karein.
5. Admin → WhatsApp Status page par "Recent errors" khali hona chahiye.

## 7. Voice note test

1. Usi number par ek chhota voice note bhejein (`2 zinger burger chahiye`
   bolein).
2. Agent transcript samajh kar reply kare (Urdu/English/Roman Urdu).
3. Order text test jaisa hi confirm hoga.

## 8. Jaan-boojh kar LIVE NAHI (intentionally not live)

- **Phone calls** — sirf design doc hai (`docs/phone-call-design.md`),
  `phone_call_enabled` false hai. Koi telephony service connected nahi.
- **Online payment** (JazzCash/Easypaisa/Card) — sirf structure bana hai,
  checkout par "jald aa raha hai" dikhta hai, sirf COD live hai.
- n8n workflows optional hain (`docs/n8n-setup.md`) — default setup mein
  zaroorat nahi.

## Kab call karein support ko

- WhatsApp Status page par koi env var "MISSING" ho
- Recent errors mein bar bar wahi error aaye
- Meta webhook verify fail ho (401/403 Vercel logs mein)
