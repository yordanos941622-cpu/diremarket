DIREGEBEYA — FINAL ROUND UPLOAD PACKAGE

FILES
- index.html: final-round frontend connected to the live DireGebeya Supabase project.
- sw.js: service worker for app-shell caching and push notification display.
- manifest.webmanifest: PWA install metadata.
- icon-192.png and icon-512.png: existing DireGebeya brand icons.
- BACKEND_STATUS.txt: applied backend changes and remaining verification notes.
- BACKEND_REMEDIATION_20270102.sql: SQL patch applied for secure digital-item PIN access.

UPLOAD
1. Upload all five runtime files (index.html, sw.js, manifest.webmanifest, icon-192.png, icon-512.png) into the same root folder on your HTTPS host.
2. Keep the filenames exactly as shown; sw.js must be beside index.html.
3. Replace the old files together, not one at a time.
4. Open the site in Android Chrome while online. The new service worker activates quietly; it does not force a reload while someone is using the app. The new HTML is picked up on the next page load/reopen.
5. Test Google sign-in, secret-phrase account creation/login, shop browsing, Addis Neger, direct messages, digital purchase/release and live streams.

WHAT CHANGED
- Google sign-in is labelled as the recommended sign-in method. Four-secret-phrase registration remains available.
- phrase-auth is deployed as version 2 with expanded CORS headers for current Supabase browser clients.
- USDT and crypto exchange offer categories are controlled by admin feature switches and are OFF by default.
- Shops are ranked consistently by category/popularity; refreshes no longer replace the visible shop list with skeletons.
- Media is reduced to Live only; the separate Radio and Songs tabs are removed.
- Footer now shows © 2027 · Ethiopia, Developed by DirPlatforms and Telegram support @diredawaonlinee.
- Paid digital items use seller-set 4-digit access PINs. Sellers re-enter the PIN when releasing an order; the buyer receives it in a private in-app notification. The secure stream checks both the buyer's account and PIN. Unsupported file types cannot be downloaded from the viewer.
- The app update flow activates the service worker quietly without an automatic page reload.

SECURITY
- The frontend contains only the public Supabase publishable key; no service-role key is included.
- Secret phrases are not saved in localStorage or database rows as plaintext.
- Digital asset files remain in the private dg-assets bucket and are streamed by the authenticated digital-content-stream function.
- Seller PINs are stored as bcrypt hashes, not plaintext. Access is account-bound and rate-limited.

CEO NOTE
The dg-ceo Edge Function is deployed. If the admin screen reports a missing GEMINI_API_KEY, add that secret in Supabase Dashboard → Project Settings → Edge Functions → Secrets. The function requires a valid Gemini API key; the frontend now displays the real error instead of incorrectly claiming the function is not deployed.
