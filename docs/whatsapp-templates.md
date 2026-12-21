# WhatsApp message templates for Meta approval

The 24-hour rule: free-form replies (the AI agent, status texts) can only be
sent within 24 hours of the customer's last message. For status notifications
**outside** that window, Meta requires **approved template messages**.

The owner submits these in **Meta App Dashboard → WhatsApp → Message Templates
→ Create template** (category: `UTILITY`, language: English **and** Urdu for
each). Use these exact texts. `{{1}}` = order code (e.g. `SR-A1B2C3`),
`{{2}}` = customer name.

After approval, add the template names to the notification dispatcher so the
out-of-window path sends the template instead of failing.

---

## 1. order_confirmed

**Roman Urdu (language: English — Meta labels it as English text):**
> Assalam o Alaikum {{2}}! Aap ka Spice Route order {{1}} confirm ho gaya hai. Hum jald hi tayyari shuru kar rahe hain.

**English (language: English):**
> Hello {{2}}! Your Spice Route order {{1}} has been confirmed. We will start preparing it shortly.

## 2. order_preparing

**Roman Urdu:**
> {{2}}, aap ka Spice Route order {{1}} ab kitchen mein taaza tayyar ho raha hai!

**English:**
> Good news {{2}}! Your Spice Route order {{1}} is now being freshly prepared in our kitchen.

## 3. order_out_for_delivery

Placeholders: {{1}} order code, {{2}} customer name, {{3}} tracking link (https://spice-route-six.vercel.app/track/{token}).

**Roman Urdu:**
> {{2}}, aap ka Spice Route order {{1}} delivery ke liye nikal chuka hai. Hamara rider jald aap tak pohanch jaye ga! Live track karein: {{3}}

**English:**
> {{2}}, your Spice Route order {{1}} is out for delivery and on its way to you! Track it live: {{3}}

## 4. order_delivered

**Roman Urdu:**
> {{2}}, aap ka Spice Route order {{1}} deliver ho gaya hai. Umeed hai aap ko khana pasand aaye ga. Shukriya!

**English:**
> {{2}}, your Spice Route order {{1}} has been delivered. Enjoy your meal, and thank you for ordering from us!

## 5. order_cancelled

**Roman Urdu:**
> {{2}}, maaf kijiye, aap ka Spice Route order {{1}} cancel kar diya gaya hai. Mazeed maloomat ke liye hum se rabta karein.

**English:**
> We're sorry {{2}}, your Spice Route order {{1}} has been cancelled. Please message us if you need any help.

---

## Submission notes

- Template **name** must match the list above (lowercase, underscores) so the
  dispatcher can map status → template automatically later.
- Category: **UTILITY** (order updates are transactional).
- Submit one Roman Urdu and one English version of each; Meta reviews usually
  take minutes to a few hours.
- These templates are only sent when a free-form reply is blocked (24-hour
  window). Inside the window the existing dynamic texts are used.
