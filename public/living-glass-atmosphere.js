(() => {
  'use strict';

  function initLivingGlass() {
    const atmosphere = document.querySelector(
      '.living-glass-atmosphere'
    );

    if (!atmosphere || atmosphere.dataset.globalGlassReady === 'true') {
      return;
    }

    atmosphere.dataset.globalGlassReady = 'true';

    /*
     * Keep the existing atmosphere as a fixed background
     * instead of letting it scroll with the hero section.
     */
    document.body.appendChild(atmosphere);

    Object.assign(atmosphere.style, {
      position: 'fixed',
      inset: '0',
      width: '100%',
      height: '100vh',
      height: '100dvh',
      pointerEvents: 'none',
      zIndex: '0',
      overflow: 'hidden'
    });

    /*
     * Keep the website content above the decorative layer.
     */
    const appRoot =
      document.querySelector('#root') ||
      document.querySelector('#app');

    if (appRoot) {
      appRoot.style.position = 'relative';
      appRoot.style.zIndex = '1';
    }

    /*
     * Add more copies of the ORIGINAL shapes.
     * Their glass appearance comes from the existing CSS.
     */
    function addObjects(selector, targetCount, className, positions) {
      const originals = Array.from(
        atmosphere.querySelectorAll(selector)
      );

      if (!originals.length) return;

      let existing = originals.length;

      while (existing < targetCount) {
        const template = originals[existing % originals.length];
        const object = template.cloneNode(true);

        object.removeAttribute('id');
        object.dataset.extraGlassObject = 'true';

        positions[existing % positions.length](object, existing);

        atmosphere.appendChild(object);
        existing++;
      }
    }

    const ringPositions = [
      (el) => {
        el.style.left = '18%';
        el.style.top = '8%';
        el.style.right = 'auto';
        el.style.bottom = 'auto';
        el.style.width = 'clamp(85px, 13vw, 175px)';
        el.style.opacity = '0.68';
        el.style.animation = 'lg-ring-float 25s ease-in-out -6s infinite';
      },
      (el) => {
        el.style.left = '64%';
        el.style.top = '48%';
        el.style.right = 'auto';
        el.style.bottom = 'auto';
        el.style.width = 'clamp(110px, 17vw, 220px)';
        el.style.opacity = '0.58';
        el.style.animation = 'lg-ring-float 29s ease-in-out -13s infinite';
      },
      (el) => {
        el.style.left = '38%';
        el.style.top = '76%';
        el.style.right = 'auto';
        el.style.bottom = 'auto';
        el.style.width = 'clamp(75px, 11vw, 145px)';
        el.style.opacity = '0.55';
        el.style.animation = 'lg-ring-float 27s ease-in-out -9s infinite';
      }
    ];

    const framePositions = [
      (el) => {
        el.style.left = '8%';
        el.style.top = '18%';
        el.style.right = 'auto';
        el.style.bottom = 'auto';
        el.style.width = 'clamp(110px, 17vw, 220px)';
        el.style.animation = 'lg-frame-float 23s ease-in-out -5s infinite';
      },
      (el) => {
        el.style.left = '55%';
        el.style.top = '12%';
        el.style.right = 'auto';
        el.style.bottom = 'auto';
        el.style.width = 'clamp(125px, 19vw, 245px)';
        el.style.animation = 'lg-frame-float 26s ease-in-out -12s infinite';
      },
      (el) => {
        el.style.left = '35%';
        el.style.top = '57%';
        el.style.right = 'auto';
        el.style.bottom = 'auto';
        el.style.width = 'clamp(100px, 15vw, 195px)';
        el.style.animation = 'lg-frame-float 24s ease-in-out -8s infinite';
      },
      (el) => {
        el.style.left = '72%';
        el.style.top =
