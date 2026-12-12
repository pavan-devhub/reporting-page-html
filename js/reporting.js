/* FEED Help > Reporting - the page's behaviour.
   Nothing here talks to a backend yet: a submitted report and the ticket tracker live only in
   this page, and the sample tickets are placeholders. */
(function () {
  'use strict';

  // Line icons used by the parts of the page that change
  var ICONS = {
    "bug": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-bug\" aria-hidden=\"true\"><path d=\"M12 20v-9\"></path><path d=\"M14 7a4 4 0 0 1 4 4v3a6 6 0 0 1-12 0v-3a4 4 0 0 1 4-4z\"></path><path d=\"M14.12 3.88 16 2\"></path><path d=\"M21 21a4 4 0 0 0-3.81-4\"></path><path d=\"M21 5a4 4 0 0 1-3.55 3.97\"></path><path d=\"M22 13h-4\"></path><path d=\"M3 21a4 4 0 0 1 3.81-4\"></path><path d=\"M3 5a4 4 0 0 0 3.55 3.97\"></path><path d=\"M6 13H2\"></path><path d=\"m8 2 1.88 1.88\"></path><path d=\"M9 7.13V6a3 3 0 1 1 6 0v1.13\"></path></svg>",
    "shield-alert": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-shield-alert\" aria-hidden=\"true\"><path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"></path><path d=\"M12 8v4\"></path><path d=\"M12 16h.01\"></path></svg>",
    "headphones": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-headphones\" aria-hidden=\"true\"><path d=\"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3\"></path></svg>",
    "message-square-plus": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-message-square-plus\" aria-hidden=\"true\"><path d=\"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z\"></path><path d=\"M12 8v6\"></path><path d=\"M9 11h6\"></path></svg>",
    "check": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-check\" aria-hidden=\"true\"><path d=\"M20 6 9 17l-5-5\"></path></svg>",
    "x": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-x\" aria-hidden=\"true\"><path d=\"M18 6 6 18\"></path><path d=\"m6 6 12 12\"></path></svg>",
    "message-square-text": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-message-square-text\" aria-hidden=\"true\"><path d=\"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z\"></path><path d=\"M7 11h10\"></path><path d=\"M7 15h6\"></path><path d=\"M7 7h8\"></path></svg>",
    "circle-alert": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-circle-alert\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\"></line><line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\"></line></svg>",
    "circle-check": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-circle-check\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"m9 12 2 2 4-4\"></path></svg>",
    "arrow-up-right": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-arrow-up-right\" aria-hidden=\"true\"><path d=\"M7 7h10v10\"></path><path d=\"M7 17 17 7\"></path></svg>"
  };

  var CATEGORIES = {
    technical: {
      title: 'Report a Technical Issue',
      icon: 'bug',
      tone: 'orange',
      chips: ['Login Error', 'Payment Failed', 'App Crash', 'Page Not Loading'],
    },
    fraud: {
      title: 'Report Fraud / Misuse',
      icon: 'shield-alert',
      tone: 'rose',
      chips: ['Fake Listing', 'Suspicious Account', 'Wrong Pricing', 'Scam Attempt'],
    },
    service: {
      title: 'Report Service Issue',
      icon: 'headphones',
      tone: 'indigo',
      chips: ['Delivery Delay', 'Quality Concern', 'Provider Behavior', 'Incomplete Service'],
    },
    feedback: {
      title: 'General Feedback',
      icon: 'message-square-plus',
      tone: 'emerald',
      chips: ['Feature Request', 'UI Improvement', 'General Praise', 'Other'],
    },
  };

  var tickets = {
    'FD-2026-8841': {
      id: 'FD-2026-8841',
      category: 'Report a Technical Issue',
      statusStep: 2, // 0: Submitted, 1: Under Review, 2: Action Taken, 3: Resolved
      timestamp: 'Dec 03, 2026 • 10:15 AM',
      note: 'Payment gateway timeout identified. Engineering team has initiated an automatic refund reconciliation.',
    },
    'FD-2026-4910': {
      id: 'FD-2026-4910',
      category: 'Report Fraud / Misuse',
      statusStep: 1,
      timestamp: 'Dec 03, 2026 • 12:40 PM',
      note: 'Assigned to Trust & Safety Specialist #14. Listing has been temporarily paused pending verification.',
    },
    'FD-2026-1024': {
      id: 'FD-2026-1024',
      category: 'Report Service Issue',
      statusStep: 3,
      timestamp: 'Dec 01, 2026 • 04:20 PM',
      note: 'Resolved. Service provider quality audit completed and compensation credit applied to your account.',
    },
  };

  var TIMELINE_STEPS = ['Submitted', 'Under Review', 'Action Taken', 'Resolved'];

  var activeCategory = 'technical';
  var selectedChips = ['Login Error'];
  var confirmationId = null;

  var $ = function (selector, root) { return (root || document).querySelector(selector); };
  var $$ = function (selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); };

  var escapeHtml = function (text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  var icon = function (name, extraClass) {
    var svg = ICONS[name];
    return extraClass ? svg.replace('class="lucide lucide-' + name + '"', 'class="lucide lucide-' + name + ' ' + extraClass + '"') : svg;
  };

  var smooth = function (element, block) {
    if (element) element.scrollIntoView({ behavior: 'smooth', block: block });
  };

  /* ---------- Hero ---------- */

  var heroWrap = $('.rp-hero .rp-wrap');
  var trackCard = $('#rp-track-card');
  var trackForm = $('#rp-track-form');
  var trackInput = $('#rp-track-input');
  var reportSection = $('#rp-report-issue');

  $('[data-action="report-issue"]').addEventListener('click', function (event) {
    event.preventDefault();
    smooth(reportSection, 'start');
  });

  // "Track a ticket": bring the ticket card into view and put the cursor in its box
  $('[data-action="open-tracker"]').addEventListener('click', function () {
    smooth(trackCard, 'nearest');
    trackInput.focus({ preventScroll: true });
  });

  var ticketStatusHtml = function (id, ticket) {
    if (!ticket) {
      return (
        '<div class="rp-track-missing">' +
          '<div class="rp-track-missing-copy">' +
            icon('circle-alert', 'rp-track-missing-icon') +
            '<div>' +
              '<h4 class="rp-track-missing-title">Ticket ID "' + escapeHtml(id) + '" Not Found</h4>' +
              '<p class="rp-track-missing-text">Please double-check your reference ID or try one of the sample IDs above.</p>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="rp-track-dismiss" data-action="close-ticket">Dismiss</button>' +
        '</div>'
      );
    }

    var steps = TIMELINE_STEPS.map(function (step, index) {
      var done = index <= ticket.statusStep;
      var current = index === ticket.statusStep;
      return (
        '<div class="rp-timeline-step">' +
          '<div class="rp-timeline-dot' + (done ? ' is-done' : '') + '">' + (done ? icon('check') : index + 1) + '</div>' +
          '<span class="rp-timeline-label' + (current ? ' is-current' : done ? ' is-done' : '') + '">' + step + '</span>' +
        '</div>'
      );
    }).join('');

    return (
      '<div class="rp-ticket">' +
        '<div class="rp-ticket-head">' +
          '<div>' +
            '<div class="rp-ticket-id-row">' +
              '<span class="rp-ticket-id">' + escapeHtml(ticket.id) + '</span>' +
              '<span class="rp-ticket-state">' + TIMELINE_STEPS[ticket.statusStep] + '</span>' +
            '</div>' +
            '<p class="rp-ticket-meta">' + escapeHtml(ticket.category) + ' &bull; ' + escapeHtml(ticket.timestamp) + '</p>' +
          '</div>' +
          '<button type="button" class="rp-ticket-close" data-action="close-ticket">' +
            '<span>Close</span>' + icon('x') +
          '</button>' +
        '</div>' +
        '<div class="rp-timeline">' +
          '<div class="rp-timeline-line" aria-hidden="true"></div>' +
          steps +
        '</div>' +
        '<div class="rp-ticket-note">' +
          icon('message-square-text') +
          '<p><strong>Latest Update:</strong> ' + escapeHtml(ticket.note) + '</p>' +
        '</div>' +
      '</div>'
    );
  };

  // The status of a looked-up ticket opens under the hero's two columns, and each lookup brings it into view
  var showTicket = function (rawId) {
    var id = rawId.trim().toUpperCase();
    var result = $('.rp-hero-result', heroWrap);
    if (!result) {
      result = document.createElement('div');
      result.className = 'rp-hero-result rp-fade-slide';
      heroWrap.appendChild(result);
    }
    result.innerHTML = ticketStatusHtml(id, tickets[id] || null);
    smooth(result, 'nearest');
  };

  heroWrap.addEventListener('click', function (event) {
    if (!event.target.closest('[data-action="close-ticket"]')) return;
    var result = $('.rp-hero-result', heroWrap);
    if (result) result.remove();
  });

  trackForm.addEventListener('submit', function (event) {
    event.preventDefault();
    showTicket(trackInput.value);
  });

  $$('.rp-hero-track-sample').forEach(function (button) {
    button.addEventListener('click', function () {
      var id = button.getAttribute('data-ticket');
      trackInput.value = id;
      showTicket(id);
    });
  });

  /* ---------- Report an Issue ---------- */

  var formCard = $('#rp-form-card');
  var formBadge = $('#rp-form-badge');
  var chipsBox = $('#rp-chips');
  var reportForm = $('#rp-report-form');
  var fileInput = $('#rp-file-upload');
  var dropzoneTitle = $('#rp-dropzone-title');

  var renderChips = function () {
    chipsBox.innerHTML = CATEGORIES[activeCategory].chips.map(function (chip) {
      var on = selectedChips.indexOf(chip) !== -1;
      return '<button type="button" class="rp-chip' + (on ? ' is-on' : '') + '" aria-pressed="' + on + '">' + escapeHtml(chip) + '</button>';
    }).join('');
  };

  chipsBox.addEventListener('click', function (event) {
    var chipButton = event.target.closest('.rp-chip');
    if (!chipButton) return;
    var chip = chipButton.textContent;
    var at = selectedChips.indexOf(chip);
    if (at === -1) selectedChips.push(chip);
    else selectedChips.splice(at, 1);
    renderChips();
  });

  $$('.rp-category').forEach(function (card) {
    card.addEventListener('click', function () {
      activeCategory = card.getAttribute('data-category');
      var active = CATEGORIES[activeCategory];
      selectedChips = [active.chips[0]];

      $$('.rp-category').forEach(function (other) {
        var selected = other === card;
        other.classList.toggle('is-selected', selected);
        other.setAttribute('aria-pressed', String(selected));
        var badge = $('.rp-category-selected', other);
        if (selected && !badge) {
          $('.rp-category-top', other).insertAdjacentHTML('beforeend', '<span class="rp-category-selected">' + icon('check') + ' Selected</span>');
        } else if (!selected && badge) {
          badge.remove();
        }
      });

      formBadge.className = 'rp-form-badge rp-badge--' + active.tone;
      formBadge.innerHTML = icon(active.icon) + '<span>' + escapeHtml(active.title) + '</span>';
      renderChips();
      smooth(formCard, 'nearest');
    });
  });

  fileInput.addEventListener('change', function () {
    var name = fileInput.files && fileInput.files[0] ? fileInput.files[0].name : '';
    dropzoneTitle.textContent = name ? 'Selected: ' + name : 'Click to upload or drag & drop a file';
    dropzoneTitle.classList.toggle('has-file', Boolean(name));
  });

  // Each submission shows (or updates) the confirmation and brings it into view
  reportForm.addEventListener('submit', function (event) {
    event.preventDefault();
    var active = CATEGORIES[activeCategory];
    var newTicketId = 'FD-2026-' + Math.floor(1000 + Math.random() * 9000);
    var now = new Date();
    var formattedTime =
      now.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }) +
      ' • ' +
      now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    var chipsSummary = selectedChips.length > 0 ? ' (' + selectedChips.join(', ') + ')' : '';

    tickets[newTicketId] = {
      id: newTicketId,
      category: active.title + chipsSummary,
      statusStep: 0,
      timestamp: formattedTime,
      note: 'Report received and queued for priority triage. A FEED specialist will review your details shortly.',
    };
    confirmationId = newTicketId;

    var confirmation = $('.rp-confirm', formCard);
    if (!confirmation) {
      confirmation = document.createElement('div');
      confirmation.className = 'rp-confirm rp-fade-slide';
      confirmation.innerHTML =
        '<div class="rp-confirm-row">' +
          '<div class="rp-confirm-copy">' +
            '<div class="rp-confirm-icon">' + icon('circle-check') + '</div>' +
            '<div>' +
              '<h4 class="rp-confirm-title">Report Submitted Successfully!</h4>' +
              '<p class="rp-confirm-text">Your unique Ticket ID is <strong class="rp-confirm-id"></strong>. Our team has been notified.</p>' +
            '</div>' +
          '</div>' +
          '<button type="button" class="rp-confirm-btn">' +
            '<span>Track This Ticket</span>' + icon('arrow-up-right') +
          '</button>' +
        '</div>';
      formCard.insertBefore(confirmation, reportForm);

      $('.rp-confirm-btn', confirmation).addEventListener('click', function () {
        if (!confirmationId) return;
        trackInput.value = confirmationId;
        showTicket(confirmationId);
      });
    }
    $('.rp-confirm-id', confirmation).textContent = newTicketId;

    reportForm.reset();
    dropzoneTitle.textContent = 'Click to upload or drag & drop a file';
    dropzoneTitle.classList.remove('has-file');
    smooth(confirmation, 'center');
  });

  /* ---------- How We Handle Your Report: one policy open at a time ---------- */

  var policyItems = $$('.rp-accordion-item');
  policyItems.forEach(function (item) {
    $('.rp-accordion-trigger', item).addEventListener('click', function () {
      var opening = !item.classList.contains('is-open');
      policyItems.forEach(function (other) {
        var open = opening && other === item;
        other.classList.toggle('is-open', open);
        $('.rp-accordion-trigger', other).setAttribute('aria-expanded', String(open));
      });
    });
  });

  /* ---------- Pictures ---------- */

  var heroImage = $('.rp-hero-img');
  var hideHeroImage = function () { heroImage.style.display = 'none'; };
  heroImage.addEventListener('error', hideHeroImage);
  if (heroImage.complete && heroImage.naturalWidth === 0) hideHeroImage();

  var teamImage = $('.rp-trust-img');
  var TEAM_IMAGE_FALLBACK = 'https://placehold.co/800x560/0F172A/FFFFFF?text=FEED+Support+Team';
  var useTeamFallback = function () {
    if (teamImage.src !== TEAM_IMAGE_FALLBACK) teamImage.src = TEAM_IMAGE_FALLBACK;
  };
  teamImage.addEventListener('error', useTeamFallback);
  if (teamImage.complete && teamImage.naturalWidth === 0) useTeamFallback();
})();
