# Sumaiya’s portfolio

Open public/index.html for a standalone copy. Edit the source files at the top level. Run `python3 build.py` after any change. The build writes public/index.html and deploy/policy.conf together. They must be released together without CDN rewriting or HTML minification. Serve only public/ on the web. The source index.html is for editing.

To test locally, run `python3 -m http.server 5050 --bind 127.0.0.1 --directory public` and open http://localhost:5050/. This development server does not enforce the production header, traffic or log policy.

## Controls

Click the ice anywhere or press Enter or Space to start the introduction. Start releases the prizes. Drag the claw onto a box, tap a box or use the navigation. Press Escape or use the × button to close a section. Drag balls and boxes to toss them. Pull the cord to switch lighting. Tap Bloop by the logo for tips.

In About Me, tap Sumaiya to reveal the biography, then tilt or pull the ID, its ribbon or a keychain. Tap the ID to turn it over. The ID and charms also respond to Enter or Space. In Skills, drag and release the pack to bounce the stickers, or select any tool in the pink pack to see where it is used.

## Editing

- index.html contains the navigation, the claw drawing and the welcome note.
- machine.js contains the project, education, experience and skills data, physics and claw mechanism.
- portfolio.js contains the seven section layouts, external links and picking sequence. My Design intentionally shows a work-in-progress card. Edit renderDesign when the collection is ready.
- opening.js controls the water, freezing, fractures, greeting and note timing. Ice grows out of the filled water on one canvas. The cracks and pieces are computed at the point of impact.
- bloop.js builds the mascot and animates the paws. still.png supplies the mascot fallback. portrait.png is a square recreation of the supplied photo. Replace that file to update only the ID portrait.
- sumaiya.png is a front-view recreation from the character sheet. pass.js uses it on a shaped depth mesh with animated gaze. It also handles the hanging ID and independent keychain motion.
- audio.js synthesizes effects locally. lights.js and controls.js handle the light switch and controls.
- intro.css, game.css and collect.css apply the styling on top of base.css.

WebGL enables the moving 3D mascot. Other browsers use the illustrated mascot with an animated entrance and exit. Reduced motion skips the long sequences. The fonts and libraries include their licenses.

## Privacy and deployment

The ID tip is shown once when at least 80% visible. It clears after 3.5 seconds or on interaction. The browser stores only the value 1 under sumaiya.badgeHint.v1 for this feature. Clearing site data resets it. Storage denial falls back to memory. The ID keeps its accessible instructions.

Use a patched Nginx on a dedicated host. Adapt deploy/nginx.conf to your hostname, certificate paths, unprivileged worker account, public directory and log location. Install deploy/policy.conf outside the document root. Keep the private key in a restricted server path and configure automatic renewal. Check nginx -t before an atomic rollout. Set public/ read-only to the worker and use a real directory without symlinks. Host the release archive and this README outside the site. For managed hosting, reproduce every applicable header and request restriction at the edge. The HTML meta policy alone cannot prevent framing or enforce transport security.

When using a reverse proxy, configure only your actual proxy addresses as trusted peers before enabling per-client limits. Validate shared networks and NAT. Rotate access logs, restrict access, set retention and alert on abnormal 4xx, 429, 5xx and traffic volume. The sample omits raw runtime error logging to avoid disclosing URLs. Configure sanitized platform health and error monitoring before launch. Never include credentials in the client or repository. Run a full-history secret scan in your upstream repository and rotate any confirmed exposure at the provider.

## Repeatable checks

Use Python 3.11 or later with Playwright for Python and Chromium. The tests default to /usr/bin/chromium. Set CHROME to a different executable if needed. Set TEST_URL to override the local server above. With that server running, execute from this directory

    python3 tests/matrix.py
    python3 tests/hint.py
    python3 tests/controls.py
    python3 tests/matrix.py webkit short

The optional WebKit check requires the matching Playwright browser. For an isolated loopback TLS test with OpenSSL and Nginx installed, run the following command. The test uses ports 9088 and 9443 and a disposable certificate.

    BROWSER_CHECK=1 python3 tests/https.py

Omit BROWSER_CHECK for HTTP assertions only. Use NGINX_BIN to override the nginx binary. No browser test dependencies are shipped to visitors.
