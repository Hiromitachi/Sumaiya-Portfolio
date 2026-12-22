# Sumaiya Claw Studio 🕹️
**Seven boxes. One claw. Unlimited tries.**

Hi, I’m Sumaiya Kalim. I build web apps and design interfaces. For my portfolio, I wanted to capture that moment at an arcade when you spot the one prize you really want and start figuring out how to reach it.

Here, every prize opens a different part of my story. And if you’re here to see my work between meetings, you can jump straight to Projects from the menu.

[Play the arcade](https://hiromitachi.github.io/Sumaiya-Portfolio/) · [Simple view](https://myportfolio-sumaiya.netlify.app/) · [View résumé](https://drive.google.com/drive/folders/1wEruKlx72TgQBf14PEBupUVGm5sBk78V?usp=sharing)

## Your first turn

Choose **Skip intro** to go straight to the claw, or play the full sequence.

1. Break the ice. Watch the water rise and freeze, then tap anywhere to shatter it.
2. Meet Bloop. My little red guide has a note for you. Press Start and watch the prizes tumble in.
3. Pick a box. Drag the claw toward a prize, tap a box, or use the navigation bar.

## A few things worth trying

- About Me — Tap my avatar, pull the lanyard, then flip the ID card. Turn up the sound for the keychains.
- Skills — Give the sticker pack a shake. Pick a sticker to see how I use that tool.
- Projects — Explore nine projects, including guided speech exercises and an AI interview coach.
- After dark — Pull the cord in the top-right corner to switch the lights off.
The My Design box is still a work in progress. I’m putting the collection together.

## Behind the glass

I used JavaScript, HTML and CSS for the interface, Matter.js for the falling prizes, and Three.js for the 3D characters. The Canvas API draws the ice fractures from the spot you tap. The Web Audio API generates the sound effects in your browser.

You can use Tab to move between controls, Enter or Space to activate buttons, and Escape to close a section. The site respects your device’s reduced-motion setting.

Keep only the current résumé in the linked public Drive folder. The bundled PDF remains available for old bookmarks. Edit the source files at the top level. Run `python3 build.py` after any change. The build writes public/index.html and deploy/policy.conf together. They must be released together without CDN rewriting or HTML minification. Serve only public/ on the web. The source index.html is for editing.

To test locally, run `python3 -m http.server 5050 --bind 127.0.0.1 --directory public` and open http://localhost:5050/. This development server does not enforce the production header, traffic or log policy.

## Controls

Click the ice anywhere or press Enter or Space to start the introduction. Start releases the prizes. Drag the claw onto a box, tap a box or use the navigation. Press Escape or use the × button to close a section. Drag balls and boxes to toss them. Pull the cord to switch lighting. Tap Bloop by the logo for tips.

In About Me, tap Sumaiya to reveal the biography, then tilt or pull the ID, its ribbon or a keychain. Tap the ID to turn it over. The ID and charms also respond to Enter or Space. In Skills, drag and release the pack to bounce the stickers, or select any tool in the pink pack to see where it is used.

## Editing

- index.html contains the navigation, the claw drawing and the welcome note.
- machine.js contains the project, education, experience and skills data, physics and claw mechanism.
- portfolio.js contains the seven section layouts, external links and picking sequence. My Design intentionally shows a work-in-progress card. Edit renderDesign when the collection is ready.
- opening.js controls the water, freezing, fractures, greeting and note timing. Ice grows out of the filled water on one canvas. The cracks and pieces are computed at the point of impact.
- bloop.js builds the mascot and animates the paws. still.png supplies the mascot fallback. portrait.png is a square recreation of the supplied photo. The build embeds matching WebP copies of still.png, portrait.png and sumaiya.png. When updating a PNG, regenerate its same-size .webp copy at quality 91.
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
