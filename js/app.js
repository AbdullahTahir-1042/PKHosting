(function (window, document) {
  'use strict';

  var PKH = window.PKH = window.PKH || {};

  var STORAGE_KEYS = {
    currency: 'pkh_currency',
    billing: 'pkh_billing'
  };

  var DEFAULTS = {
    currency: 'PKR',
    billing: 'monthly'
  };

  var state = {
    currency: DEFAULTS.currency,
    billing: DEFAULTS.billing
  };

  var els = {};

  function q(selector, root) {
    return (root || document).querySelector(selector);
  }

  function qa(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }

  function cacheEls() {
    els.html = document.documentElement;
    els.navToggle = q('#nav-toggle');
    els.nav = q('#site-nav');
    els.navOverlay = q('#nav-overlay');
    els.navClose = q('#nav-close');
    els.currencySelect = q('#currency-select');
    els.currencyDropdown = q('#currency-dropdown');
    els.currencyTrigger = q('#currency-trigger');
    els.currencyTriggerValue = q('#currency-trigger-value');
    els.currencyTriggerFlag = q('#currency-trigger-flag');
    els.currencyMenu = q('#currency-menu');
    els.currencyOptions = qa('.currency-option[data-currency]');
    els.billingRadios = qa('input[name="billing"]');
    els.planCards = qa('.plan-card[data-monthly-pkr]');
    els.announcer = q('#price-announcer');
  }

  function markJsReady() {
    if (els.html) {
      els.html.classList.remove('no-js');
      els.html.classList.add('js');
    }
  }

  function normalizeCurrency(value) {
    var code = String(value || '').toUpperCase();
    if (PKH.currency && PKH.currency.isSupported(code)) return code;
    return DEFAULTS.currency;
  }

  function normalizeBilling(value) {
    return value === 'annual' ? 'annual' : DEFAULTS.billing;
  }

  function loadPreferences() {
    if (!PKH.storage) return;
    var savedCurrency = PKH.storage.get(STORAGE_KEYS.currency);
    var savedBilling = PKH.storage.get(STORAGE_KEYS.billing);

    if (savedCurrency !== null) {
      state.currency = normalizeCurrency(savedCurrency);
      if (savedCurrency !== state.currency) {
        PKH.storage.set(STORAGE_KEYS.currency, state.currency);
      }
    }

    if (savedBilling !== null) {
      state.billing = normalizeBilling(savedBilling);
      if (savedBilling !== state.billing) {
        PKH.storage.set(STORAGE_KEYS.billing, state.billing);
      }
    }
  }

  function savePreference(key, value) {
    if (!PKH.storage || !STORAGE_KEYS[key]) return;
    PKH.storage.set(STORAGE_KEYS[key], value);
  }

  function syncControls() {
    if (els.currencySelect) {
      els.currencySelect.value = state.currency;
    }
    syncCurrencyDropdown();
    els.billingRadios.forEach(function (radio) {
      radio.checked = radio.value === state.billing;
      radio.disabled = false;
    });
    if (els.currencyTrigger) {
      els.currencyTrigger.disabled = false;
    }
    var controls = q('.pricing-controls');
    if (controls) controls.classList.remove('is-loading');
  }

  function getCurrencyLabel(code) {
    var map = { PKR: 'PKR — Pakistani Rupee', USD: 'USD — US Dollar', GBP: 'GBP — British Pound' };
    return map[code] || map.PKR;
  }

  function getCurrencyFlagSvg(code) {
    var flags = {
      PKR: '<svg viewBox="0 0 24 16" width="24" height="16" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="16" fill="#0A6A3A"/><rect x="0" y="0" width="6" height="16" fill="#F4F4F4"/><circle cx="14.2" cy="8" r="4.1" fill="#F4F4F4"/><circle cx="15.5" cy="6.9" r="3.4" fill="#0A6A3A"/><polygon points="17.7,5.2 18.2,6.6 19.7,6.6 18.5,7.5 19,8.9 17.7,8 16.4,8.9 16.9,7.5 15.7,6.6 17.2,6.6" fill="#F4F4F4"/></svg>',
      USD: '<svg viewBox="0 0 24 16" width="24" height="16" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="16" fill="#B22234"/><g fill="#FFFFFF"><rect y="1.23" width="24" height="1.23"/><rect y="3.69" width="24" height="1.23"/><rect y="6.15" width="24" height="1.23"/><rect y="8.62" width="24" height="1.23"/><rect y="11.08" width="24" height="1.23"/><rect y="13.54" width="24" height="1.23"/></g><rect width="10" height="8.62" fill="#3C3B6E"/></svg>',
      GBP: '<svg viewBox="0 0 24 16" width="24" height="16" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="16" fill="#012169"/><path d="M0 0 24 16M24 0 0 16" stroke="#FFF" stroke-width="3.2"/><path d="M0 0 24 16M24 0 0 16" stroke="#C8102E" stroke-width="2"/><path d="M12 0v16M0 8h24" stroke="#FFF" stroke-width="5.2"/><path d="M12 0v16M0 8h24" stroke="#C8102E" stroke-width="3.2"/></svg>'
    };
    return flags[code] || flags.PKR;
  }

  function syncCurrencyDropdown() {
    if (els.currencyTriggerValue) {
      els.currencyTriggerValue.textContent = getCurrencyLabel(state.currency);
    }
    if (els.currencyTriggerFlag) {
      els.currencyTriggerFlag.innerHTML = getCurrencyFlagSvg(state.currency);
    }
    if (els.currencyOptions && els.currencyOptions.length) {
      els.currencyOptions.forEach(function (opt) {
        var selected = opt.getAttribute('data-currency') === state.currency;
        opt.classList.toggle('is-selected', selected);
        opt.setAttribute('aria-selected', selected ? 'true' : 'false');
      });
    }
  }

  function closeCurrencyDropdown(focusTrigger) {
    if (!els.currencyDropdown || !els.currencyTrigger) return;
    els.currencyDropdown.classList.remove('is-open');
    els.currencyTrigger.setAttribute('aria-expanded', 'false');
    if (focusTrigger) els.currencyTrigger.focus();
  }

  function openCurrencyDropdown() {
    if (!els.currencyDropdown || !els.currencyTrigger) return;
    els.currencyDropdown.classList.add('is-open');
    els.currencyTrigger.setAttribute('aria-expanded', 'true');
    var selected = q('.currency-option.is-selected', els.currencyMenu);
    if (selected) selected.focus();
  }

  function toggleCurrencyDropdown() {
    if (!els.currencyDropdown) return;
    if (els.currencyDropdown.classList.contains('is-open')) closeCurrencyDropdown(false);
    else openCurrencyDropdown();
  }

  function selectCurrency(code) {
    var next = normalizeCurrency(code);
    state.currency = next;
    savePreference('currency', next);
    syncCurrencyDropdown();
    render();
    closeCurrencyDropdown(true);
  }

  function getPlanData(card) {
    var monthlyPkr = Number(card.getAttribute('data-monthly-pkr'));
    if (!isFinite(monthlyPkr) || monthlyPkr < 0) monthlyPkr = 0;
    var pricing = PKH.pricing.getPlanPricing(monthlyPkr);
    return {
      name: card.getAttribute('data-plan') || 'plan',
      monthlyPkr: monthlyPkr,
      annualMonthlyEquivalent: pricing.annualMonthlyEquivalent,
      annualTotal: pricing.annualTotal,
      annualSavings: pricing.annualSavings
    };
  }

  function formatMoney(amountPkr) {
    return PKH.currency.format(amountPkr, state.currency);
  }

  function formatAmount(amountPkr) {
    return PKH.currency.formatAmount(amountPkr, state.currency);
  }

  function updateCard(card) {
    var data = getPlanData(card);
    var currencyEl = q('[data-price-currency]', card);
    var amountEl = q('[data-price-amount]', card);
    var periodEl = q('[data-price-period]', card);
    var noteEl = q('[data-billing-note]', card);
    var totalEl = q('[data-annual-total]', card);
    var oldPriceEl = q('[data-old-price]', card);

    if (currencyEl) currencyEl.textContent = PKH.currency.getSymbol(state.currency);

    if (state.billing === 'annual') {
      if (oldPriceEl) {
        oldPriceEl.textContent = '';
        var percent = data.monthlyPkr > 0 ? Math.round((data.annualSavings / (data.monthlyPkr * 12)) * 100) : 0;
        var oldAmt = document.createElement('span');
        oldAmt.className = 'plan-old-amount';
        oldAmt.textContent = formatMoney(data.monthlyPkr);
        var off = document.createElement('span');
        off.className = 'plan-sale-tag';
        off.innerHTML = '<span class="plan-sale-tag-dot" aria-hidden="true"></span><span class="plan-sale-tag-text">' + percent + '% OFF</span>';
        oldPriceEl.appendChild(oldAmt);
        oldPriceEl.appendChild(off);
        oldPriceEl.setAttribute('aria-hidden', 'false');
      }
      if (amountEl) amountEl.textContent = formatAmount(data.annualMonthlyEquivalent);
      if (periodEl) periodEl.textContent = '/month';
      if (noteEl) {
        noteEl.textContent = 'Billed annually ';
        var savings = document.createElement('span');
        savings.className = 'plan-savings';
        savings.textContent = 'Save ' + formatMoney(data.annualSavings);
        noteEl.appendChild(savings);
      }
      if (totalEl) {
        totalEl.textContent = formatMoney(data.annualTotal) + ' billed every 12 months';
        totalEl.setAttribute('aria-hidden', 'false');
      }
    } else {
      if (oldPriceEl) {
        oldPriceEl.textContent = '';
        oldPriceEl.setAttribute('aria-hidden', 'true');
      }
      if (amountEl) amountEl.textContent = formatAmount(data.monthlyPkr);
      if (periodEl) periodEl.textContent = '/month';
      if (noteEl) noteEl.textContent = 'Billed monthly';
      if (totalEl) {
        totalEl.textContent = '';
        totalEl.setAttribute('aria-hidden', 'true');
      }
    }
  }

  function announcePrices() {
    if (!els.announcer) return;
    var currencyLabel = state.currency;
    var billingLabel = state.billing === 'annual' ? 'annual billing' : 'monthly billing';
    var parts = els.planCards.map(function (card) {
      var data = getPlanData(card);
      var name = card.getAttribute('data-plan');
      var displayName = name ? name.replace(/-/g, ' ') : 'Plan';
      displayName = displayName.charAt(0).toUpperCase() + displayName.slice(1);
      var amount = state.billing === 'annual' ? data.annualMonthlyEquivalent : data.monthlyPkr;
      return displayName + ' ' + formatMoney(amount) + ' per month';
    });
    els.announcer.textContent = 'Prices updated to ' + currencyLabel + ', ' + billingLabel + '. ' + parts.join('. ') + '.';
  }

  function render() {
    els.planCards.forEach(updateCard);
    announcePrices();
  }

  function onCurrencyChange(event) {
    var next = normalizeCurrency(event.target.value);
    state.currency = next;
    savePreference('currency', next);
    syncCurrencyDropdown();
    render();
  }

  function onBillingChange(event) {
    if (!event.target.checked) return;
    var next = normalizeBilling(event.target.value);
    state.billing = next;
    savePreference('billing', next);
    render();
  }

  function closeNav() {
    if (!els.navToggle || !els.nav) return;
    els.navToggle.setAttribute('aria-expanded', 'false');
    els.navToggle.setAttribute('aria-label', 'Open menu');
    els.nav.classList.remove('is-open');
    if (els.navOverlay) els.navOverlay.classList.remove('is-open');
    document.body.classList.remove('nav-open');
  }

  function openNav() {
    if (!els.navToggle || !els.nav) return;
    els.navToggle.setAttribute('aria-expanded', 'true');
    els.navToggle.setAttribute('aria-label', 'Close menu');
    els.nav.classList.add('is-open');
    if (els.navOverlay) els.navOverlay.classList.add('is-open');
    document.body.classList.add('nav-open');
  }

  function toggleNav() {
    if (!els.navToggle) return;
    var expanded = els.navToggle.getAttribute('aria-expanded') === 'true';
    if (expanded) {
      closeNav();
    } else {
      openNav();
    }
  }

  function bindNav() {
    if (!els.navToggle || !els.nav) return;

    els.navToggle.addEventListener('click', toggleNav);
    if (els.navClose) els.navClose.addEventListener('click', function () { closeNav(); els.navToggle.focus(); });
    if (els.navOverlay) els.navOverlay.addEventListener('click', function () { closeNav(); els.navToggle.focus(); });

    els.nav.addEventListener('click', function (event) {
      var link = event.target.closest('a[href^="#"]');
      if (link) closeNav();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && els.navToggle.getAttribute('aria-expanded') === 'true') {
        closeNav();
        els.navToggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 820) {
        closeNav();
      }
    });
  }

  function bindControls() {
    if (els.currencySelect) {
      els.currencySelect.addEventListener('change', onCurrencyChange);
    }
    if (els.currencyTrigger) {
      els.currencyTrigger.addEventListener('click', toggleCurrencyDropdown);
      els.currencyTrigger.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openCurrencyDropdown();
        }
        if (event.key === 'Escape') {
          closeCurrencyDropdown(false);
        }
      });
    }
    if (els.currencyOptions && els.currencyOptions.length) {
      els.currencyOptions.forEach(function (opt, index) {
        opt.setAttribute('tabindex', '-1');
        opt.addEventListener('click', function () {
          selectCurrency(opt.getAttribute('data-currency'));
        });
        opt.addEventListener('keydown', function (event) {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            selectCurrency(opt.getAttribute('data-currency'));
          } else if (event.key === 'Escape') {
            event.preventDefault();
            closeCurrencyDropdown(true);
          } else if (event.key === 'ArrowDown') {
            event.preventDefault();
            var next = els.currencyOptions[index + 1] || els.currencyOptions[0];
            next.focus();
          } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            var prev = els.currencyOptions[index - 1] || els.currencyOptions[els.currencyOptions.length - 1];
            prev.focus();
          } else if (event.key === 'Tab') {
            closeCurrencyDropdown(false);
          }
        });
      });
    }
    document.addEventListener('click', function (event) {
      if (!els.currencyDropdown) return;
      if (!els.currencyDropdown.contains(event.target)) closeCurrencyDropdown(false);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && els.currencyDropdown && els.currencyDropdown.classList.contains('is-open')) {
        closeCurrencyDropdown(true);
      }
    });
    els.billingRadios.forEach(function (radio) {
      radio.addEventListener('change', onBillingChange);
    });
  }

  function init() {
    cacheEls();
    markJsReady();
    if (!PKH.currency || !PKH.pricing || !PKH.storage) {
      var controls = q('.pricing-controls');
      if (controls) controls.classList.remove('is-loading');
      return;
    }
    loadPreferences();
    syncControls();
    bindNav();
    bindControls();
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window, document);
