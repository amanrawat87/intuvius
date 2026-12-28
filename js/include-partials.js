/**
 * Intuivus Website - Shared Partials Loader & Navigation Synchronizer
 *
 * Fetches and injects partials/header.html and partials/footer.html into #site-header
 * and #site-footer, with embedded fallbacks so file:// works identically to hosting.
 */

(function (window) {
  'use strict';

  const EMBEDDED_HEADER_HTML = `<!-- Main Header (Shared Partial) -->
<header class="main-header header-style-two">
  <div class="outer-box">
    <div class="header-lower">
      <!-- Main box -->
      <div class="main-box">
        <div class="logo-box">
          <div class="logo">
            <a href="index.html" class="d-inline-flex align-items-center text-decoration-none">
              <img src="images/logo-intuivus-color.png" alt="Intuivus" style="height: 48px; width: auto; object-fit: contain;">
            </a>
          </div>
        </div>

        <!-- Nav Box -->
        <div class="nav-outer">
          <nav class="nav main-menu">
            <ul class="navigation">
              <li><a href="index.html">Home</a></li>
              <li class="dropdown">
                <a href="trialops360.html" class="nav-dropdown-toggle">
                  <span>Technology</span>
                  <svg class="nav-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
                </a>
                <ul class="nav-dropdown-menu">
                  <li class="nav-dd-item">
                    <a href="trialops360.html" class="nav-dd-card">
                      <span class="nav-dd-icon" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
                      </span>
                      <span class="nav-dd-body">
                        <span class="nav-dd-title-row">
                          <span class="nav-dd-title">TrialOps360</span>
                        </span>
                        <span class="nav-dd-desc">Clinical trial budgeting, forecasting &amp; planning</span>
                      </span>
                      <span class="nav-dd-arrow" aria-hidden="true">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                      </span>
                    </a>
                  </li>
                </ul>
              </li>
              <li><a href="about.html">About</a></li>
              <li><a href="contact.html">Contact</a></li>
            </ul>
          </nav>
        </div>

        <!-- Action Box -->
        <div class="action-box">
          <div class="header-btn" style="gap: 12px; display: flex; align-items: center;">
            <a class="header-btn-secondary" href="contact.html?enquiry=budget"><span class="btn-text">Get Complimentary Budget</span></a>
            <a class="header-btn-primary" href="contact.html?enquiry=demo"><span class="btn-text">Request a Demo</span></a>
          </div>

          <!-- Mobile Nav toggler -->
          <div class="mobile-nav-toggler" aria-label="Open navigation menu" role="button" tabindex="0">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
              <line x1="4" y1="6" x2="20" y2="6"></line>
              <line x1="4" y1="12" x2="20" y2="12"></line>
              <line x1="4" y1="18" x2="20" y2="18"></line>
            </svg>
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Mobile Menu -->
  <div class="mobile-menu" aria-label="Mobile Navigation" role="dialog" aria-modal="true">
    <div class="menu-backdrop"></div>
    <nav class="menu-box">
      <div class="upper-box">
        <div class="nav-logo">
          <a href="index.html" class="d-inline-flex align-items-center text-decoration-none">
            <img src="images/logo-intuivus-color.png" alt="Intuivus" style="height: 44px; width: auto; object-fit: contain;">
          </a>
        </div>
        <div class="close-btn" aria-label="Close navigation menu" role="button" tabindex="0">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </div>
      </div>
      <ul class="navigation clearfix">
        <!-- Populated and synchronized by js/include-partials.js -->
      </ul>
      <div class="drawer-cta-box p-3 d-flex flex-column gap-2">
        <a class="header-btn-primary w-100 text-center" href="contact.html?enquiry=demo"><span class="btn-text">Request a Demo</span></a>
        <a class="header-btn-secondary w-100 text-center" href="contact.html?enquiry=budget"><span class="btn-text">Get Complimentary Budget</span></a>
      </div>
    </nav>
  </div>
  <!-- End Mobile Menu -->

  <!-- Sticky Header -->
  <div class="sticky-header">
    <div class="auto-container">
      <div class="inner-container">
        <div class="logo">
          <a href="index.html" class="d-inline-flex align-items-center text-decoration-none">
            <img src="images/logo-intuivus-color.png" alt="Intuivus" style="height: 48px; width: auto; object-fit: contain;">
          </a>
        </div>

        <div class="nav-outer">
          <nav class="main-menu">
            <div class="navbar-collapse show collapse clearfix">
              <ul class="navigation clearfix">
                <!-- Populated and synchronized by js/include-partials.js -->
              </ul>
            </div>
          </nav>
          <div class="mobile-nav-toggler"><span class="icon lnr-icon-bars"></span></div>
        </div>
      </div>
    </div>
  </div>
  <!-- End Sticky Menu -->
</header>
`;

  const EMBEDDED_FOOTER_HTML = `<!-- Main Footer (Tycoon Dotted Particle Style) -->
<footer class="main-footer footer-style-one tycoon-footer" id="main-site-footer">
  <div class="outer-box">
    <div class="footer-container">
      <div class="footer-top-grid">

        <!-- Col 1: Services & Company -->
        <div class="footer-links-col">
          <div class="footer-col-title">SERVICES &amp; COMPANY</div>
          <ul class="footer-slash-links">
            <li class="footer-link-item">
              <a href="index.html">
                <span class="footer-link-icon" aria-hidden="true"><i class="fa-solid fa-house"></i></span>
                <span>HOME</span>
              </a>
            </li>
            <li class="footer-link-item">
              <a href="trialops360.html">
                <span class="footer-link-icon" aria-hidden="true"><i class="fa-solid fa-chart-pie"></i></span>
                <span>TRIALOPS360</span>
              </a>
            </li>
            <li class="footer-link-item">
              <a href="other-systems.html">
                <span class="footer-link-icon" aria-hidden="true"><i class="fa-solid fa-network-wired"></i></span>
                <span>OTHER SYSTEMS</span>
              </a>
            </li>
            <li class="footer-link-item">
              <a href="about.html">
                <span class="footer-link-icon" aria-hidden="true"><i class="fa-solid fa-circle-info"></i></span>
                <span>ABOUT US</span>
              </a>
            </li>
            <li class="footer-link-item">
              <a href="contact.html">
                <span class="footer-link-icon" aria-hidden="true"><i class="fa-solid fa-envelope"></i></span>
                <span>CONTACT</span>
              </a>
            </li>
          </ul>
        </div>

        <!-- Col 2: Dotted Matrix INTUIVUS (Moved up to replace center section) -->
        <div class="footer-center-col footer-brand-particle-col">
          <div class="footer-particle-container" id="footer-particle-container">
            <canvas id="footer-particle-canvas"></canvas>
          </div>
        </div>

        <!-- Col 3: Social -->
        <div class="footer-right-col">
          <div class="footer-col-title">SOCIAL</div>
          <ul class="footer-slash-links">
            <li class="footer-link-item">
              <a href="https://linkedin.com/company/intuivus" target="_blank" rel="noopener">
                <span class="footer-link-icon" aria-hidden="true"><i class="fa-brands fa-linkedin-in"></i></span>
                <span>LINKEDIN</span>
              </a>
            </li>
            <li class="footer-link-item">
              <a href="https://twitter.com/intuivus" target="_blank" rel="noopener">
                <span class="footer-link-icon" aria-hidden="true"><i class="fa-brands fa-twitter"></i></span>
                <span>TWITTER</span>
              </a>
            </li>
            <li class="footer-link-item">
              <a href="https://instagram.com/intuivus" target="_blank" rel="noopener">
                <span class="footer-link-icon" aria-hidden="true"><i class="fa-brands fa-instagram"></i></span>
                <span>INSTAGRAM</span>
              </a>
            </li>
          </ul>
        </div>

      </div>

      <div class="footer-middle-divider"></div>

      <div class="footer-copy-row">
        <span>&copy; 2026 ALL RIGHTS RESERVED</span>
        <span>INTUIVUS &mdash; CLINICAL TRIAL SYSTEMS</span>
        <span class="footer-dev-credit">Developed by <a href="https://www.thewebtycoons.com/" target="_blank" rel="noopener noreferrer">Web Tycoons</a></span>
      </div>
    </div>
  </div>
</footer>
<!-- Request Demo Modal (Clean Side-by-side Vector Visual & Form Layout) -->
<div class="modal fade demo-popup-modal" id="requestDemoModal" tabindex="-1" aria-labelledby="requestDemoModalLabel" aria-hidden="true">
  <div class="modal-dialog modal-dialog-centered demo-modal-dialog">
    <div class="modal-content demo-modal-content">
      <div class="modal-body p-0">
        <button type="button" class="btn-close demo-modal-close" data-bs-dismiss="modal" aria-label="Close"></button>
        <div class="row g-0 align-items-stretch">
          
          <!-- Left Column: Vector Visual Showcase -->
          <div class="col-md-5 d-none d-md-block demo-modal-media-col position-relative overflow-hidden p-0">
            <img src="images/vectors/who-teams-feature.png" alt="TrialOps360 3D architecture" class="w-100 h-100 d-block" style="object-fit: cover; object-position: center;">
            <div class="demo-modal-img-overlay"></div>
            <div class="demo-modal-caption-wrap p-4 d-flex flex-column justify-content-between h-100 position-absolute" style="z-index: 3; inset: 0;">
              <div>
                <h3 class="demo-modal-media-title mb-2" style="font-size: 1.25rem; font-weight: 700; color: #ffffff; line-height: 1.3;">
                  Explore TrialOps360
                </h3>
                <p class="demo-modal-media-desc mb-0" style="font-size: 0.85rem; color: #cbd5e1; line-height: 1.5; margin-bottom: 0 !important;">
                  Review structured study planning workflows tailored to your clinical trial requirements.
                </p>
              </div>
              <div class="demo-modal-media-footer pt-2">
                <span class="text-white-50" style="font-size: 0.78rem; letter-spacing: 0.01em;">
                  Trial budgeting, site planning, and study schedules
                </span>
              </div>
            </div>
          </div>

          <!-- Right Column: Interactive Form -->
          <div class="col-md-7 p-4 p-lg-4 demo-modal-form-col">
            <div class="demo-modal-header mb-3">
              <h3 class="title fw-bold mb-1" id="requestDemoModalLabel" style="color: #0f172a; font-size: 1.35rem; line-height: 1.25;">Request a Demo</h3>
              <p class="mb-0" style="color: #475569; font-size: 0.85rem;">Share your details below and our team will follow up to arrange a discussion.</p>
            </div>

            <form id="popup_demo_form" name="popup_demo_form" novalidate>
              <div class="row g-2 mb-2">
                <div class="col-sm-6">
                  <label for="demo_full_name" class="form-label">Full Name <span class="text-danger">*</span></label>
                  <input id="demo_full_name" name="full_name" class="form-control" type="text" placeholder="Full name" required>
                  <div class="invalid-feedback">Please enter your full name.</div>
                </div>
                <div class="col-sm-6">
                  <label for="demo_work_email" class="form-label">Work Email <span class="text-danger">*</span></label>
                  <input id="demo_work_email" name="work_email" class="form-control" type="email" placeholder="name@organization.com" required>
                  <div class="invalid-feedback">Please enter a valid work email.</div>
                </div>
              </div>

              <div class="row g-2 mb-2">
                <div class="col-sm-6">
                  <label for="demo_company" class="form-label">Company / Organisation <span class="text-danger">*</span></label>
                  <input id="demo_company" name="company" class="form-control" type="text" placeholder="Organisation name" required>
                  <div class="invalid-feedback">Please enter your organisation.</div>
                </div>
                <div class="col-sm-6">
                  <label for="demo_job_title" class="form-label">Role / Title</label>
                  <input id="demo_job_title" name="job_title" class="form-control" type="text" placeholder="Clinical Operations">
                </div>
              </div>

              <div class="mb-2">
                <label for="demo_focus_area" class="form-label">Primary Area of Interest</label>
                <select id="demo_focus_area" name="focus_area" class="form-control select2-searchable" data-placeholder="Select Primary Area of Interest" style="width: 100%;">
                  <option value="TrialOps360 Overview">TrialOps360 Overview</option>
                  <option value="Clinical Trial Budgeting">Clinical Trial Budgeting</option>
                  <option value="Site Planning & Feasibility">Site Planning &amp; Feasibility</option>
                  <option value="Scenario Comparison">Scenario Comparison</option>
                </select>
              </div>

              <div class="mb-2">
                <label for="demo_notes" class="form-label">Study Details or Questions (optional)</label>
                <textarea id="demo_notes" name="notes" class="form-control" rows="2" placeholder="Optional context about your study phase or planning requirements..."></textarea>
              </div>

              <div class="mt-3">
                <button type="submit" class="header-btn-primary demo-modal-submit-btn w-100 py-2 d-flex align-items-center justify-content-center gap-2 border-0">
                  <span class="btn-text">Submit Request</span>
                  <i class="fa-solid fa-arrow-right"></i>
                </button>
              </div>

              <div id="demo-success-alert" class="alert alert-success mt-2 mb-0 py-2" style="display: none; background: rgba(34, 197, 94, 0.14); border-color: rgba(34, 197, 94, 0.3); color: #166534; font-size: 0.85rem;" role="status">
                Thank you. We have received your request and will follow up shortly.
              </div>
            </form>
          </div>

        </div>
      </div>
    </div>
  </div>
</div>`;

  async function loadPartial(selector, url, fallbackHtml) {
    const target = document.querySelector(selector);
    if (!target) {
      return false;
    }

    if (window.location.protocol === 'file:' && fallbackHtml) {
      target.innerHTML = fallbackHtml;
      return true;
    }

    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('HTTP ' + response.status + ' loading ' + url);
      }
      target.innerHTML = await response.text();
      return true;
    } catch (error) {
      if (fallbackHtml) {
        target.innerHTML = fallbackHtml;
        return true;
      }
      console.error('Intuivus Partials: Error loading ' + url + ':', error);
      return false;
    }
  }

  function markActiveNavigation() {
    const path = window.location.pathname || '';
    const pageName = path.split('/').pop() || 'index.html';

    document.querySelectorAll('.main-header .main-menu .navigation a').forEach(function (link) {
      const href = (link.getAttribute('href') || '').split('?')[0];
      if (href === pageName || (pageName === '' && href === 'index.html')) {
        const li = link.closest('li');
        if (li) li.classList.add('current');
        const parentDropdown = link.closest('li.dropdown');
        if (parentDropdown) parentDropdown.classList.add('current');
      }
    });
  }

  // Ensure .mobile-menu is attached directly to document.body
  // so it is NEVER constrained by headers with backdrop-filter or overflow-x clip
  function attachMobileMenuToBody() {
    const mobileMenu = document.querySelector('.mobile-menu');
    if (mobileMenu && mobileMenu.parentElement !== document.body) {
      document.body.appendChild(mobileMenu);
    }
  }

  function syncThemeNavigation() {
    markActiveNavigation();

    // Ensure mobile drawer is attached to body
    attachMobileMenuToBody();

    if (!window.jQuery) return;
    const $ = window.jQuery;

    $('.main-header .navigation li.dropdown').each(function () {
      if (!$(this).children('.dropdown-btn').length) {
        $(this).append('<div class="dropdown-btn"><i class="fa fa-angle-down"></i></div>');
      }
    });

    const navContent = $('.main-header .main-menu .navigation').html();
    if (navContent) {
      if ($('.mobile-menu .navigation').length) {
        $('.mobile-menu .navigation').html(navContent);
      }
      if ($('.sticky-header .navigation').length) {
        $('.sticky-header .navigation').html(navContent);
      }
    }

    // Direct jQuery handlers as fallback
    $('.mobile-nav-toggler').off('click').on('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      attachMobileMenuToBody();
      $('body').addClass('mobile-menu-visible');
    });

    $('.mobile-menu .close-btn, .mobile-menu .menu-backdrop').off('click').on('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      $('body').removeClass('mobile-menu-visible');
    });

    $('.mobile-menu li.dropdown .dropdown-btn').off('click').on('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      const parentLi = $(this).closest('li.dropdown');
      parentLi.toggleClass('open');
      $(this).toggleClass('active');
      parentLi.find('> ul').slideToggle(280);
    });

    // Close mobile drawer when an inner link is clicked
    $('.mobile-menu .navigation a:not(.nav-dropdown-toggle)').off('click.closeDrawer').on('click.closeDrawer', function () {
      $('body').removeClass('mobile-menu-visible');
    });
  }

  // Global Delegated Listeners (Vanilla JS with capture: true for bulletproof execution)
  if (typeof document !== 'undefined' && !window._intuivusMobileMenuAttached) {
    window._intuivusMobileMenuAttached = true;

    document.addEventListener('click', function (e) {
      // Toggle button clicked
      const toggler = e.target.closest('.mobile-nav-toggler');
      if (toggler) {
        e.preventDefault();
        e.stopPropagation();
        attachMobileMenuToBody();
        document.body.classList.add('mobile-menu-visible');
        return;
      }

      // Close button or backdrop clicked
      const closer = e.target.closest('.mobile-menu .close-btn, .mobile-menu .menu-backdrop');
      if (closer) {
        e.preventDefault();
        e.stopPropagation();
        document.body.classList.remove('mobile-menu-visible');
        return;
      }

      // Dropdown arrow clicked in mobile menu
      const ddBtn = e.target.closest('.mobile-menu li.dropdown .dropdown-btn');
      if (ddBtn) {
        e.preventDefault();
        e.stopPropagation();
        const parentLi = ddBtn.closest('li.dropdown');
        if (parentLi) {
          parentLi.classList.toggle('open');
          ddBtn.classList.toggle('active');
          const subMenu = parentLi.querySelector('ul');
          if (subMenu) {
            subMenu.style.display = subMenu.style.display === 'block' ? 'none' : 'block';
          }
        }
        return;
      }

      // Nav link clicked in mobile menu (close drawer)
      const navLink = e.target.closest('.mobile-menu .navigation a:not(.nav-dropdown-toggle)');
      if (navLink) {
        document.body.classList.remove('mobile-menu-visible');
      }
    }, true);

    // Escape key closes mobile menu
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('mobile-menu-visible')) {
        document.body.classList.remove('mobile-menu-visible');
      }
    });
  }

  
  function initDemoModalHandler() {
    // Intercept any click on Request a Demo buttons/links to show the modal
    document.addEventListener('click', function (e) {
      var btn = e.target.closest('a, button');
      if (!btn) return;
      var text = (btn.textContent || '').trim().toLowerCase();
      var href = btn.getAttribute('href') || '';
      var isDemoTrigger = btn.dataset.bsTarget === '#requestDemoModal' ||
                          btn.hasAttribute('data-open-demo-modal') ||
                          href === '#requestDemoModal' ||
                          href.indexOf('enquiry=demo') !== -1 ||
                          text === 'request a demo' ||
                          text === 'request a 30-min demo';
      if (isDemoTrigger) {
        var modalEl = document.getElementById('requestDemoModal');
        if (modalEl) {
          if (modalEl.parentElement !== document.body) {
            document.body.appendChild(modalEl);
          }
          if (window.bootstrap && window.bootstrap.Modal) {
            e.preventDefault();
            var modal = bootstrap.Modal.getOrCreateInstance(modalEl);
            modal.show();
          }
        }
      }
    });

    // Handle popup demo form submit
    document.addEventListener('submit', function (e) {
      if (e.target && e.target.id === 'popup_demo_form') {
        e.preventDefault();
        var form = e.target;
        var fullName = document.getElementById('demo_full_name');
        var workEmail = document.getElementById('demo_work_email');
        var company = document.getElementById('demo_company');
        var alertBox = document.getElementById('demo-success-alert');

        var isValid = true;
        if (!fullName || !fullName.value.trim()) {
          if (fullName) fullName.classList.add('is-invalid');
          isValid = false;
        } else if (fullName) {
          fullName.classList.remove('is-invalid');
        }

        if (!workEmail || !workEmail.value.trim() || !workEmail.value.includes('@')) {
          if (workEmail) workEmail.classList.add('is-invalid');
          isValid = false;
        } else if (workEmail) {
          workEmail.classList.remove('is-invalid');
        }

        if (!company || !company.value.trim()) {
          if (company) company.classList.add('is-invalid');
          isValid = false;
        } else if (company) {
          company.classList.remove('is-invalid');
        }

        if (!isValid) return;

        if (alertBox) {
          alertBox.style.display = 'block';
        }
        form.reset();
        setTimeout(function() {
          var modalEl = document.getElementById('requestDemoModal');
          if (modalEl && window.bootstrap && window.bootstrap.Modal) {
            var modal = bootstrap.Modal.getInstance(modalEl);
            if (modal) modal.hide();
            if (alertBox) alertBox.style.display = 'none';
          }
        }, 3000);
      }
    });
  }

  async function initPartials() {
    initDemoModalHandler();
    await loadPartial('#site-header', 'partials/header.html?v=10.0', EMBEDDED_HEADER_HTML);
    attachMobileMenuToBody();
    var heroLogo = document.querySelector('.main-header.header-style-two .logo-box .logo img');
    if (heroLogo) {
      heroLogo.src = 'images/logo-intuivus-color.png';
      heroLogo.style.height = '48px';
      heroLogo.style.width = 'auto';
    }
    syncThemeNavigation();
    await loadPartial('#site-footer', 'partials/footer.html?v=10.0', EMBEDDED_FOOTER_HTML);
    var modalEl = document.getElementById('requestDemoModal');
    if (modalEl && modalEl.parentElement !== document.body) {
      document.body.appendChild(modalEl);
    }
    if (typeof window.initFooterParticles === 'function') {
      window.initFooterParticles();
    }
    initSelect2Dropdowns();
  }

  function initSelect2Dropdowns() {
    if (typeof jQuery === 'undefined' || !jQuery.fn.select2) {
      setTimeout(initSelect2Dropdowns, 100);
      return;
    }
    var $modal = $('#requestDemoModal');
    var $select = $('#demo_focus_area');
    if ($select.length) {
      if ($select.hasClass('select2-hidden-accessible')) {
        $select.select2('destroy');
      }
      $select.select2({
        dropdownParent: $modal.length ? $modal : $('body'),
        width: '100%',
        minimumResultsForSearch: 0
      });
    }

    var $contactSelect = $('#enquiry_type');
    if ($contactSelect.length && !$contactSelect.hasClass('select2-hidden-accessible')) {
      $contactSelect.select2({
        width: '100%',
        minimumResultsForSearch: 0
      });
    }
  }

  // Event handlers for modal & search autofocus
  document.addEventListener('shown.bs.modal', function (e) {
    if (e.target && e.target.id === 'requestDemoModal') {
      initSelect2Dropdowns();
    }
  });

  if (typeof jQuery !== 'undefined') {
    jQuery(document).on('select2:open', function () {
      setTimeout(function () {
        var searchField = document.querySelector('.select2-container--open .select2-search__field');
        if (searchField) {
          searchField.focus();
        }
      }, 50);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPartials);
  } else {
    initPartials();
  }

  // Smooth scroll-reveal animations across all sections
  function initSectionAnimations() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    var sections = document.querySelectorAll('main section, .main-content section, section');
    if (!sections.length) return;

    var itemSelector = [
      '.approach-card',
      '.mv-bento-card',
      '.pylon-showcase-feature',
      '.pylon-text-card',
      '.pylon-media-card',
      '.faq-item',
      '.t360-card',
      '.bento-card',
      '.journey-card',
      '.contact-card',
      '.cta-banner-card'
    ].join(', ');

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.classList.add('sec-anim-in');
        var items = el.querySelectorAll('.sec-anim-item');
        items.forEach(function (item, idx) {
          item.style.transitionDelay = Math.min(idx * 130, 650) + 'ms';
          item.classList.add('sec-anim-in');
        });
        observer.unobserve(el);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    var secDirs = ['bottom', 'left', 'right', 'top'];
    var cardDirs = ['left', 'bottom', 'right', 'top'];

    sections.forEach(function (sec, index) {
      // Keep first/hero/breadcrumb section immediately visible on load
      var rect = sec.getBoundingClientRect();
      if (index === 0 || rect.top < window.innerHeight * 0.85 || sec.classList.contains('hero-section') || sec.classList.contains('page-title-section')) {
        return;
      }
      sec.setAttribute('data-anim', secDirs[index % secDirs.length]);
      sec.classList.add('sec-anim-ready');
      var cards = sec.querySelectorAll(itemSelector);
      cards.forEach(function (card, cardIdx) {
        card.setAttribute('data-anim', cardDirs[cardIdx % cardDirs.length]);
        card.classList.add('sec-anim-item');
      });
      observer.observe(sec);
    });
  }

  // Auto-toggle hero slider controls: hide arrows & pagination when <= 1 slide
  function initHeroSingleSlideCheck() {
    var heroSwiper = document.querySelector('.hyper-main-swiper');
    if (!heroSwiper) return;
    var slides = heroSwiper.querySelectorAll('.swiper-slide');
    var isSingle = slides.length <= 1;
    var controls = heroSwiper.querySelectorAll('.hyper-nav-prev, .hyper-nav-next, .hyper-bottom-bar');
    controls.forEach(function (el) {
      el.style.display = isSingle ? 'none' : '';
    });
    if (isSingle && heroSwiper.swiper) {
      heroSwiper.swiper.allowTouchMove = false;
      if (heroSwiper.swiper.autoplay && heroSwiper.swiper.autoplay.running) {
        heroSwiper.swiper.autoplay.stop();
      }
    }
  }

  // Remove 4 media icon cards, expand 4 team cards to wider 2x2 gradient grid
  function initTeamsIconBadges() {
    var grid = document.querySelector('.pylon-showcase-grid');
    if (!grid) return;
    // Homepage (#about) & About page (.about-section): "Welcome to Intuivus" + welcome-growth-3d.png
    var aboutSec = document.querySelector('#about, .about-section, main section:has(.image-inner)');
    if (aboutSec) {
      var aboutTitle = aboutSec.querySelector('.sec-title .title, h2.title');
      if (aboutTitle) {
        aboutTitle.textContent = 'Welcome to Intuivus';
      }
      var aboutImgWrap = aboutSec.querySelector('.image-inner');
      if (aboutImgWrap) {
        aboutImgWrap.style.setProperty('background', '#f8f7ff', 'important');
        aboutImgWrap.style.setProperty('min-height', '0', 'important');
        aboutImgWrap.innerHTML = '<img src="images/vectors/welcome-growth-3d.png" alt="Clinical Trial Analytics Dashboard" class="w-100" style="display:block;object-fit:contain;width:100%;height:auto;">';
      }
    }

    // Apply clean lavender gradient & remove 3D art on cards across all pages (about.html, trialops360.html, etc.)
    var subpageCards = document.querySelectorAll('.mv-bento-card, .t360-card, .bento-card, .journey-card');
    subpageCards.forEach(function (card) {
      var art = card.querySelector('.mv-bento-art, .t360-card-art, .bento-card-art');
      if (art) art.remove();
      if (!card.classList.contains('mv-bento--violet') && !card.classList.contains('mv-bento--dark')) {
        card.style.setProperty('background', 'linear-gradient(135deg, #ffffff 0%, #f5f3ff 55%, #e9d5ff 100%)', 'important');
        card.style.setProperty('border', '1px solid rgba(109, 40, 217, 0.18)', 'important');
        card.style.setProperty('box-shadow', '0 14px 32px rgba(109, 40, 217, 0.1)', 'important');
      }
    });

    var lightApproachCard = document.querySelector('.approach-split-card--light');
    if (lightApproachCard) {
      lightApproachCard.style.setProperty('background', 'linear-gradient(135deg, #ffffff 0%, #f5f3ff 55%, #e9d5ff 100%)', 'important');
      lightApproachCard.style.setProperty('border', '1px solid rgba(109, 40, 217, 0.18)', 'important');
    }

    // Remove Our Approach icons
    var approachArts = document.querySelectorAll('.approach-split-art, .approach-card-art');
    approachArts.forEach(function (art) {
      art.remove();
    });

    // Style Organisations & Planning Challenges cards (.audience-tier-card) with lavender gradient & remove icons
    var orgCards = document.querySelectorAll('.audience-tier-card');
    orgCards.forEach(function (card) {
      card.style.setProperty('position', 'relative', 'important');
      card.style.setProperty('background', 'linear-gradient(135deg, #ffffff 0%, #f5f3ff 55%, #e9d5ff 100%)', 'important');
      card.style.setProperty('border', '1px solid rgba(109, 40, 217, 0.18)', 'important');
      card.style.setProperty('border-left', '4px solid #6d28d9', 'important');
      card.style.setProperty('box-shadow', '0 14px 32px rgba(109, 40, 217, 0.1)', 'important');
      card.style.setProperty('min-height', '195px', 'important');
      card.style.setProperty('height', 'auto', 'important');
      card.style.setProperty('padding', '32px 28px', 'important');
      var desc = card.querySelector('.audience-tier-desc');
      if (desc) {
        desc.style.setProperty('margin-bottom', '0', 'important');
        desc.style.setProperty('padding-bottom', '0', 'important');
      }
      var body = card.querySelector('.audience-card-body');
      if (body) {
        body.style.setProperty('flex', '0 0 auto', 'important');
        body.style.setProperty('min-height', '0', 'important');
        body.style.setProperty('padding-bottom', '0', 'important');
        body.style.setProperty('margin-bottom', '0', 'important');
      }
      var footer = card.querySelector('.audience-card-footer');
      if (footer) footer.remove();
      var art = card.querySelector('.audience-card-art');
      if (art) art.remove();
    });

    var whoSec = document.getElementById('who-it-is-for');
    if (whoSec) {
      var groups = whoSec.querySelectorAll('.audience-tier-group');
      if (groups.length === 2) {
        groups[0].parentNode.insertBefore(groups[1], groups[0]);
      }
    }
    var showcase = document.querySelector('.pylon-teams-showcase');
    if (showcase) {
      showcase.style.setProperty('grid-template-columns', '1fr', 'important');
    }
    var featureBox = document.querySelector('.pylon-showcase-feature');
    if (featureBox) {
      featureBox.remove();
    }
    var mediaCards = grid.querySelectorAll('.pylon-media-card');
    mediaCards.forEach(function (card) {
      card.remove();
    });
    if (window.innerWidth > 991) {
      grid.style.setProperty('grid-template-columns', 'repeat(4, minmax(0, 1fr))', 'important');
    } else if (window.innerWidth > 575) {
      grid.style.setProperty('grid-template-columns', 'repeat(2, minmax(0, 1fr))', 'important');
    }
    var textCards = grid.querySelectorAll('.pylon-text-card');
    textCards.forEach(function (card) {
      card.style.setProperty('position', 'relative', 'important');
      card.style.setProperty('background', 'linear-gradient(135deg, #ffffff 0%, #f5f3ff 55%, #e9d5ff 100%)', 'important');
      card.style.setProperty('border', '1px solid rgba(109, 40, 217, 0.18)', 'important');
      card.style.setProperty('border-top', '4px solid #6d28d9', 'important');
      card.style.setProperty('box-shadow', '0 14px 32px rgba(109, 40, 217, 0.1)', 'important');
      var oldBadge = card.querySelector('.pylon-card-corner-icon');
      if (oldBadge) oldBadge.remove();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSectionAnimations);
    document.addEventListener('DOMContentLoaded', initHeroSingleSlideCheck);
    document.addEventListener('DOMContentLoaded', initTeamsIconBadges);
  } else {
    initSectionAnimations();
    initHeroSingleSlideCheck();
    initTeamsIconBadges();
  }

  window.IntuivusPartials = {
    loadPartial: loadPartial,
    initPartials: initPartials,
    syncThemeNavigation: syncThemeNavigation
  };

})(typeof window !== 'undefined' ? window : this);
