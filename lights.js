const CLAW_GRADIENT_PALETTE = {
      light: {
        steelRod: ['#1e2024', '#b9bec4', '#ffffff', '#5c6066', '#22252a'],
        steelHousing: ['#24272c', '#8b9097', '#f6f8fa', '#6d7279', '#2b2e33', '#dfe3e8', '#3a3d42'],
        pistonChrome: ['#2c2f34', '#d8dce0', '#ffffff', '#686d73', '#222529'],
        armChrome: ['#2a2d32', '#fbfcfd', '#9ca1a7', '#484c52', '#dadfe3'],
        linkBarSteel: ['#404449', '#f2f4f7', '#8b9096', '#292c30'],
        boltPin: ['#ffffff', '#c4c8cd', '#5d6167', '#1e2024'],
        cableShadow: '#8b280e'
      },
      dark: {
        steelRod: ['#0f1013', '#5a5f67', '#aeb4bc', '#2e3136', '#101215'],
        steelHousing: ['#121417', '#4a4e55', '#9aa1aa', '#383b40', '#16181b', '#7d838b', '#1b1d21'],
        pistonChrome: ['#16181c', '#767c85', '#b8bec6', '#33363b', '#111316'],
        armChrome: ['#131518', '#9ea5ae', '#52575e', '#24272c', '#7a8088'],
        linkBarSteel: ['#1e2024', '#8e959e', '#464a50', '#15171a'],
        boltPin: ['#c4cad2', '#6b7179', '#2f3237', '#0e1012'],
        cableShadow: '#421206'
      }
    };

    function applyClawTheme(targetTheme) {
      const palette = CLAW_GRADIENT_PALETTE[targetTheme === 'dark' ? 'dark' : 'light'];
      Object.keys(palette).forEach(id => {
        if (id === 'cableShadow') {
          const el = document.getElementById('clawCableShadow');
          if (el) el.setAttribute('stroke', palette[id]);
          return;
        }
        const grad = document.getElementById(id);
        if (!grad || typeof grad.querySelectorAll !== 'function') return;
        const stops = grad.querySelectorAll('stop');
        palette[id].forEach((col, idx) => {
          if (stops[idx]) stops[idx].setAttribute('stop-color', col);
        });
      });
    }

    const worldSwitchCtrl = (() => {
      const control = document.getElementById('chainWrap');
      let wipeRafId = null;
      let wipeTimer = null;
      let pullTimer = null;

      function updateControlAria(currentTheme) {
        if (!control) return;
        const isDark = currentTheme === 'dark';
        control.setAttribute('aria-pressed', String(isDark));
        control.setAttribute('aria-label', isDark ? 'Pull cord to return to light world' : 'Pull cord to switch to dark world');
        control.classList.toggle('is-transitioning', transitionState !== 'idle');
      }

      function applyWorldTheme(nextTheme) {
        const isDark = nextTheme === 'dark';
        theme = isDark ? 'dark' : 'light';
        darkMode = isDark;
        document.body.classList.toggle('dark', isDark);
        document.body.classList.toggle('dark-nav', isDark);
        document.body.classList.toggle('dark-hero', isDark);
        applyClawTheme(theme);
        physics.setVisualTheme(theme);
        updateControlAria(theme);
      }

      function setWipeProgress(p) {
        if (!darkLayer) return;
        const clamped = Math.max(0, Math.min(1, p));
        darkLayer.style.clipPath='circle('+(145*clamped)+'vmax at 96% 10%)';
      }

      function startWorldWipe(targetTheme, onWipeComplete) {
        const toDark = targetTheme === 'dark';
        if (!darkLayer) { onWipeComplete(); return; }
        darkLayer.classList.remove('wiping-to-dark', 'wiping-to-light');
        darkLayer.classList.add(toDark ? 'wiping-to-dark' : 'wiping-to-light');
        setWipeProgress(0);

        const duration = prefersReduced ? 90 : 710;
        const startTs = performance.now();
        let lastFrameTs = startTs;
        let elapsed = 0;

        const stepWipe = (now) => {
          if (document.hidden) {
            lastFrameTs = now;
            wipeRafId = requestAnimationFrame(stepWipe);
            return;
          }
          const dt = Math.min(48, Math.max(0, now - lastFrameTs));
          lastFrameTs = now;
          elapsed += dt;
          const raw = Math.min(1, elapsed / duration);
          // Smooth ease-in-out sweep coordinated with falling drain
          const eased = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) * 0.5;
          setWipeProgress(eased);

          if (eased >= 0.08) document.body.classList.toggle('dark-nav', toDark);
          if (eased >= 0.42) document.body.classList.toggle('dark-hero', toDark);

          if (raw < 1) {
            wipeRafId = requestAnimationFrame(stepWipe);
          } else {
            wipeRafId = null;
            onWipeComplete();
          }
        };

        wipeRafId = requestAnimationFrame(stepWipe);
      }

      function clearWipeLayer() {
        if (!darkLayer) return;
        darkLayer.classList.remove('wiping-to-dark', 'wiping-to-light');
        setWipeProgress(0);
      }

      function animatePullFeedback(swingDeg = -6) {
        if (!control) return;
        if (pullTimer) clearTimeout(pullTimer);
        control.classList.add('is-primed');
        control.style.setProperty('--pull', '34px');
        control.style.setProperty('--cord-stretch', '1.028');
        swingCtrl.setChainAngle(swingDeg * 0.5);
        pullTimer = setTimeout(() => {
          control.classList.remove('is-primed');
          control.style.setProperty('--pull', '0px');
          control.style.setProperty('--cord-stretch', '1');
          swingCtrl.setChainAngle(swingDeg);
          swingCtrl.kick(0, swingDeg * 1.4);
          pullTimer = null;
        }, prefersReduced ? 20 : 80);
      }

      function trigger(fromDrag = false, releaseSwing = -7) {
        if (!entered || isWorldTransitioning()) return false;
        if(pulling||busy)return false;sfx('click');const targetTheme = theme === 'dark' ? 'light' : 'dark';
        transitionState = 'pulling';
        updateControlAria(theme);

        // Safely release any currently held or opening box so all 7 boxes drain cleanly
        forceReleaseForWorldSwitch();

        if (!fromDrag) animatePullFeedback(releaseSwing);
        else {
          swingCtrl.setChainAngle(releaseSwing);
          swingCtrl.kick(0, releaseSwing * 1.4);
        }

        const beginDrainAndWipe = () => {
          if (transitionState === 'idle') return;
          transitionState = 'draining';
          updateControlAria(theme);

          let drainFinished = false;
          let wipeFinished = false;

          const maybeRefill = () => {
            if (!drainFinished || !wipeFinished) return;
            transitionState = 'refilling';sfx('drop');
            updateControlAria(targetTheme);
            applyWorldTheme(targetTheme);
            clearWipeLayer();

            physics.refillWorld(targetTheme, {
              reduced: prefersReduced,
              onSettling: () => {
                if (transitionState === 'refilling') transitionState = 'settling';
              },
              onSettled: () => {
                transitionState = 'idle';
                updateControlAria(theme);
                if (!prefersReduced && motionCtrl) motionCtrl.activateOnReady();
              }
            });
          };

          physics.drainWorld({
            reduced: prefersReduced,
            onDrained: () => {
              drainFinished = true;
              maybeRefill();
            }
          });

          const wipeDelay = prefersReduced ? 20 : 140;
          wipeTimer = setTimeout(() => {
            wipeTimer = null;
            startWorldWipe(targetTheme, () => {
              wipeFinished = true;
              maybeRefill();
            });
          }, wipeDelay);
        };

        if (prefersReduced) {
          beginDrainAndWipe();
        } else {
          setTimeout(beginDrainAndWipe, fromDrag ? 70 : 120);
        }
        return true;
      }

      return {
        trigger,
        applyWorldTheme,
        get state() { return transitionState; },
        get theme() { return theme; }
      };
    })();

    function toggleDark() {
      worldSwitchCtrl.trigger(false, -6);
    }

    function setupChain() {
      const control = document.getElementById('chainWrap');
      let drag = null, skipClickUntil = 0;
      const PULL_THRESHOLD = 26;

      control.addEventListener('pointerdown', e => {
        if ((e.button !== 0 && e.pointerType === 'mouse') || !entered || isWorldTransitioning()) return;
        drag = { id: e.pointerId, x: e.clientX, y: e.clientY, delta: 0, swing: 0 };
        control.setPointerCapture(e.pointerId);
        control.classList.add('dragging');
      });

      control.addEventListener('pointermove', e => {
        if (!drag || drag.id !== e.pointerId) return;
        const rawDy = Math.max(0, e.clientY - drag.y);
        // Mechanical resistance curve beyond initial slack (~34px)
        const resisted = rawDy <= 34 ? rawDy : 34 + (rawDy - 34) * 0.48;
        drag.delta = Math.min(68, resisted);
        drag.swing = Math.max(-13, Math.min(13, (drag.x - e.clientX) * 0.22));
        const stretch = 1 + (drag.delta / 68) * 0.036;
        control.style.setProperty('--pull', `${drag.delta.toFixed(1)}px`);
        control.style.setProperty('--swing', `${drag.swing.toFixed(2)}deg`);
        control.style.setProperty('--cord-stretch', stretch.toFixed(4));
        control.classList.toggle('is-primed', drag.delta >= PULL_THRESHOLD);
      });

      function finish(e, commit) {
        if (!drag || drag.id !== e.pointerId) return;
        const distance = drag.delta;
        const lastSwing = drag.swing;
        drag = null;
        control.classList.remove('dragging', 'is-primed');
        control.style.setProperty('--pull', '0px');
        control.style.setProperty('--cord-stretch', '1');
        swingCtrl.setChainAngle(lastSwing);
        if (commit && distance >= PULL_THRESHOLD) {
          skipClickUntil = performance.now() + 80;
          worldSwitchCtrl.trigger(true, lastSwing || -7);
        } else if (distance > 6) {
          skipClickUntil = performance.now() + 80;
          swingCtrl.kick(0, lastSwing * 0.8);
        }
      }

      control.addEventListener('pointerup', e => finish(e, true));
      control.addEventListener('pointercancel', e => finish(e, false));
      control.addEventListener('lostpointercapture', e => finish(e, false));
      control.addEventListener('click', e => {
        e.stopPropagation();
        if (performance.now() <= skipClickUntil) { skipClickUntil = 0; return; }
        skipClickUntil = 0;
        if (!entered || isWorldTransitioning()) return;
        worldSwitchCtrl.trigger(false, -6);
      });
    }

    function onResize() { physics.onResize(); if (currentIndex !== null) { moveHeldDisplay(currentIndex, true); } else centerClawIdle(true); }
