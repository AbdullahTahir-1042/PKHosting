(function (window) {
  'use strict';

  var PKH = window.PKH = window.PKH || {};

  var RATES = {
    PKR: 1,
    USD: 278.5,
    GBP: 355.0
  };

  var LOCALES = {
    PKR: 'en-PK',
    USD: 'en-US',
    GBP: 'en-GB'
  };

  var SYMBOLS = {
    PKR: 'Rs',
    USD: '$',
    GBP: '\u00A3'
  };

  var formatters = {};

  function isSupported(code) {
    return Object.prototype.hasOwnProperty.call(RATES, code);
  }

  function getRate(code) {
    return isSupported(code) ? RATES[code] : RATES.PKR;
  }

  function getSymbol(code) {
    return isSupported(code) ? SYMBOLS[code] : SYMBOLS.PKR;
  }

  function getFractionDigits(code) {
    return code === 'PKR' ? 0 : 2;
  }

  function getFormatter(code) {
    var safeCode = isSupported(code) ? code : 'PKR';
    if (formatters[safeCode]) return formatters[safeCode];

    var options = {
      style: 'currency',
      currency: safeCode,
      minimumFractionDigits: getFractionDigits(safeCode),
      maximumFractionDigits: getFractionDigits(safeCode)
    };

    try {
      formatters[safeCode] = new Intl.NumberFormat(LOCALES[safeCode], options);
    } catch (e) {
      try {
        formatters[safeCode] = new Intl.NumberFormat('en-US', options);
      } catch (e2) {
        formatters[safeCode] = null;
      }
    }
    return formatters[safeCode];
  }

  function format(amountPkr, code) {
    var safeCode = isSupported(code) ? code : 'PKR';
    var value = Number(amountPkr) / getRate(safeCode);
    var formatter = getFormatter(safeCode);

    if (formatter) {
      try {
        return formatter.format(value);
      } catch (e) {
        // fall through to manual format
      }
    }

    var digits = getFractionDigits(safeCode);
    var fixed = value.toFixed(digits);
    var parts = fixed.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    var num = parts.join('.');
    return getSymbol(safeCode) + (safeCode === 'PKR' ? ' ' : '') + num;
  }

  function formatAmount(amountPkr, code) {
    var safeCode = isSupported(code) ? code : 'PKR';
    var value = Number(amountPkr) / getRate(safeCode);
    var digits = getFractionDigits(safeCode);

    try {
      return new Intl.NumberFormat(LOCALES[safeCode] || 'en-US', {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits
      }).format(value);
    } catch (e) {
      var fixed = value.toFixed(digits);
      var parts = fixed.split('.');
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      return parts.join('.');
    }
  }

  PKH.currency = {
    RATES: RATES,
    isSupported: isSupported,
    getSymbol: getSymbol,
    format: format,
    formatAmount: formatAmount
  };
})(window);
