/**
 * Intuivus - Interactive Dot Matrix Particle Text
 * Renders "INTUIVUS" as a grid of crisp LED dots with real-time
 * magnetic vortex dispersion on mouse hover and touch interaction.
 */

(function (window) {
  'use strict';

  function initFooterParticles() {
    var canvas = document.getElementById('footer-particle-canvas');
    var container = document.getElementById('footer-particle-container');
    if (!canvas || !container) {
      return;
    }

    // Prevent duplicate re-initialization on multiple calls
    if (canvas._particleInitialized) {
      if (typeof canvas._rebuildParticles === 'function') {
        canvas._rebuildParticles();
      }
      return;
    }
    canvas._particleInitialized = true;

    var ctx = canvas.getContext('2d');
    var particles = [];
    var width = 0;
    var height = 0;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);

    var mouse = {
      x: -9999,
      y: -9999,
      radius: 110,
      isHovered: false
    };

    function Particle(originX, originY, radius) {
      this.originX = originX;
      this.originY = originY;
      this.x = originX + (Math.random() - 0.5) * 4;
      this.y = originY + (Math.random() - 0.5) * 4;
      this.vx = 0;
      this.vy = 0;
      this.radius = radius;
      this.baseRadius = radius;
      this.spring = 0.14 + Math.random() * 0.04;
      this.friction = 0.85;
      this.activeGlow = 0;
    }

    Particle.prototype.update = function () {
      if (mouse.isHovered) {
        var dx = this.x - mouse.x;
        var dy = this.y - mouse.y;
        var dist = Math.hypot(dx, dy);

        if (dist < mouse.radius && dist > 0) {
          var force = (mouse.radius - dist) / mouse.radius;
          var angle = Math.atan2(dy, dx);

          // Fast, punchy instantaneous radial repulsion
          var repelStrength = force * 38;
          var repelX = Math.cos(angle) * repelStrength;
          var repelY = Math.sin(angle) * repelStrength;

          // Energetic vortex / orbital swirl
          var swirlAngle = angle + Math.PI / 2;
          var swirlStrength = force * 22;
          var swirlX = Math.cos(swirlAngle) * swirlStrength;
          var swirlY = Math.sin(swirlAngle) * swirlStrength;

          this.vx += repelX + swirlX;
          this.vy += repelY + swirlY;
          this.activeGlow = Math.min(1, this.activeGlow + 0.45);
        }
      }

      // Snappy spring physics back to grid origin
      this.vx += (this.originX - this.x) * this.spring;
      this.vy += (this.originY - this.y) * this.spring;
      this.vx *= this.friction;
      this.vy *= this.friction;
      this.x += this.vx;
      this.y += this.vy;

      this.activeGlow = Math.max(0, this.activeGlow - 0.035);
    };

    function buildParticles() {
      width = container.clientWidth || 750;
      height = container.clientHeight || 190;
      if (width < 50) {
        setTimeout(buildParticles, 100);
        return;
      }
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);

      particles = [];

      var offscreen = document.createElement('canvas');
      offscreen.width = width;
      offscreen.height = height;
      var offCtx = offscreen.getContext('2d');

      // Font size responsive to container width (prominent, bold scale for footer center column)
      var fontSize = Math.min(Math.floor(width / 6.4), Math.floor(height * 0.76), 130);
      offCtx.fillStyle = '#ffffff';
      offCtx.font = '900 ' + fontSize + 'px "Inter", "Plus Jakarta Sans", "Poppins", "Arial Black", sans-serif';
      offCtx.textAlign = 'center';
      offCtx.textBaseline = 'middle';
      if ('letterSpacing' in offCtx) {
        offCtx.letterSpacing = '0.04em';
      }

      var text = 'INTUIVUS';
      offCtx.fillText(text, width / 2, height / 2);

      var imgData = offCtx.getImageData(0, 0, width, height);
      var data = imgData.data;

      // Grid dot spacing and radius matching LED dot matrix style (high density & crisp glow)
      var dotSpacing = Math.max(3.8, Math.min(4.8, fontSize * 0.038));
      var dotRadius = Math.max(1.25, Math.min(1.5, fontSize * 0.012));

      for (var y = 0; y < height; y += dotSpacing) {
        for (var x = 0; x < width; x += dotSpacing) {
          var px = Math.floor(x);
          var py = Math.floor(y);
          var index = (py * width + px) * 4;
          var alpha = data[index + 3];

          if (alpha > 120) {
            particles.push(new Particle(x, y, dotRadius));
          }
        }
      }
    }

    canvas._rebuildParticles = buildParticles;

    var isRunning = false;
    var rafFooterId = null;

    function animate() {
      if (!isRunning) return;
      ctx.clearRect(0, 0, width, height);

      var len = particles.length;

      // 1. Update physics for all particles
      for (var i = 0; i < len; i++) {
        particles[i].update();
      }

      // 2. High-performance Batched Render - Batch A: Inactive crisp white LED dots
      ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
      ctx.beginPath();
      for (var j = 0; j < len; j++) {
        var p = particles[j];
        if (p.activeGlow <= 0.08) {
          ctx.moveTo(p.x + p.radius, p.y);
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        }
      }
      ctx.fill();

      // 3. Batch B: Active electric glowing particles (vibrant cyan halo + white core)
      var hasActive = false;
      ctx.fillStyle = 'rgba(56, 189, 248, 0.40)';
      ctx.beginPath();
      for (var k = 0; k < len; k++) {
        var pa = particles[k];
        if (pa.activeGlow > 0.08) {
          hasActive = true;
          var glowR = pa.radius * 2.4;
          ctx.moveTo(pa.x + glowR, pa.y);
          ctx.arc(pa.x, pa.y, glowR, 0, Math.PI * 2);
        }
      }
      if (hasActive) {
        ctx.fill();

        // Batch C: Active inner electric cyan core
        ctx.fillStyle = 'rgba(125, 211, 252, 0.95)';
        ctx.beginPath();
        for (var m = 0; m < len; m++) {
          var pac = particles[m];
          if (pac.activeGlow > 0.08) {
            var coreR = pac.radius * 1.35;
            ctx.moveTo(pac.x + coreR, pac.y);
            ctx.arc(pac.x, pac.y, coreR, 0, Math.PI * 2);
          }
        }
        ctx.fill();
      }

      rafFooterId = requestAnimationFrame(animate);
    }

    function startAnimation() {
      if (!isRunning) {
        isRunning = true;
        animate();
      }
    }

    function stopAnimation() {
      isRunning = false;
      if (rafFooterId) {
        cancelAnimationFrame(rafFooterId);
        rafFooterId = null;
      }
    }

    if ('IntersectionObserver' in window) {
      var footerObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            updateCanvasRect();
            startAnimation();
          } else {
            stopAnimation();
          }
        });
      }, { threshold: 0.01 });
      footerObs.observe(container);
    } else {
      startAnimation();
    }

    // Cache canvas bounding rect to avoid layout reflows on high-frequency mousemove
    var canvasRect = null;
    function updateCanvasRect() {
      if (canvas) {
        canvasRect = canvas.getBoundingClientRect();
      }
    }
    updateCanvasRect();
    window.addEventListener('resize', updateCanvasRect, { passive: true });
    window.addEventListener('scroll', updateCanvasRect, { passive: true });

    function updateMousePos(e) {
      if (!canvasRect) updateCanvasRect();
      mouse.x = e.clientX - canvasRect.left;
      mouse.y = e.clientY - canvasRect.top;
      mouse.isHovered = true;
    }

    container.addEventListener('mousemove', updateMousePos);
    container.addEventListener('mouseenter', function (e) {
      updateCanvasRect();
      mouse.x = e.clientX - (canvasRect ? canvasRect.left : 0);
      mouse.y = e.clientY - (canvasRect ? canvasRect.top : 0);
      mouse.isHovered = true;
    });
    container.addEventListener('mouseleave', function () {
      mouse.isHovered = false;
      mouse.x = -9999;
      mouse.y = -9999;
    });

    container.addEventListener('touchmove', function (e) {
      if (e.touches.length > 0) {
        if (!canvasRect) updateCanvasRect();
        mouse.x = e.touches[0].clientX - canvasRect.left;
        mouse.y = e.touches[0].clientY - canvasRect.top;
        mouse.isHovered = true;
      }
    }, { passive: true });

    container.addEventListener('touchend', function () {
      mouse.isHovered = false;
      mouse.x = -9999;
      mouse.y = -9999;
    });

    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        buildParticles();
      }, 150);
    });

    buildParticles();
    // Animation is managed dynamically by IntersectionObserver above
  }

  window.initFooterParticles = initFooterParticles;

  // Auto-init when DOM ready or when partials load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      setTimeout(initFooterParticles, 150);
    });
  } else {
    setTimeout(initFooterParticles, 150);
  }

})(typeof window !== 'undefined' ? window : this);
