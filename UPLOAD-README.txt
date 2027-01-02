DIREGEBEYA — FRONTEND UPLOAD PACKAGE

Files in this folder:
- index.html: updated frontend connected to the live DireGebeya Supabase project.
- sw.js: service worker for app-shell caching and remote push notification display.
- manifest.webmanifest: Android/PWA install metadata.
- icon-192.png and icon-512.png: app icons extracted from the frontend's existing brand icon.

UPLOAD
1. Upload all five files into the same root folder of your HTTPS website.
2. Keep the filenames exactly as shown. In particular, keep sw.js next to index.html.
3. Open the website in Android Chrome and sign in.
4. If an older version is cached, use the app's Update prompt or clear the site's cache once.
5. Test Google sign-in, secret-phrase sign-in, profile completion, Addis Neger posting, direct messages, shop creation, delivery application, reselling and digital content.

SECURITY
- The HTML contains only the public Supabase client key, never the service-role key.
- Secret phrases are not stored in the browser or database as plaintext. The backend stores a challenge digest and derives the Supabase Auth credential from the phrase set.
- Secret-phrase users must submit a private Gmail address, full name and phone number in their profile. Gmail submission is required but the current flow does not send a separate Gmail ownership-verification code.
- Digital files are held in the private dg-assets bucket and streamed through the authenticated digital-content-stream Edge Function. Public catalogue previews remain separate.

BACKEND
The matching database changes and Edge Functions have already been applied/deployed to the live diremarket Supabase project. Do not rerun older SQL scripts from previous builds over this version.
