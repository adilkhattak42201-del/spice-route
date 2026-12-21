# Spice Route ko Desktop App ki tarah Install karein

Spice Route ek installable app (PWA) hai. Ye ek **shortcut to the live site**
hai — offline mode mein taqreeban kuch kaam nahi karta (sirf basic app shell).

> Zaroori: install ke liye **live URL** use karein:
> https://spice-route-six.vercel.app — localhost par install ka matlab nahi.

## Chrome / Edge (Windows, Mac, Linux)

1. Browser mein https://spice-route-six.vercel.app/admin kholein aur admin
   login karein.
2. Address bar ke right side mein **install icon** par click karein
   (monitor-arrow jaisa nishaan), ya menu (⋮) →
   **"Install Spice Route"** / **"Install app"**.
3. Confirm karein — app apni alag window mein khulega, taskbar/Start menu
   mein icon aa jaye ga.

## Android (Chrome)

1. Site kholein → menu (⋮) → **"Add to Home screen"** / **"Install app"**.

## iPhone / iPad (Safari)

1. Site kholein → Share button → **"Add to Home Screen"**.

## Offline mein kya chalta hai?

- Taqreeban kuch nahi — menu, orders, admin sab **live internet** chahte hain
  kyunke data Supabase se aata hai.
- Sirf app shell (basic page frame) cache hota hai. `/admin`, `/api`,
  `/track` aur koi bhi query-string request **kabhi cache nahi hoti** — ye
  security aur fresh data ke liye jaan-boojh kar hai.

## Service worker update

Naya version dekhne ke liye page refresh karein; purana cache khud-ba-khud
clear ho jata hai (cache version bump hota hai).
