(function (window) {
  'use strict';

  var PKH = window.PKH = window.PKH || {};

  function toNumber(value) {
    var n = Number(value);
    return isFinite(n) && n >= 0 ? n : 0;
  }

  function getAnnualMonthlyEquivalent(monthlyPkr) {
    var monthly = toNumber(monthlyPkr);
    return (monthly * 10) / 12;
  }

  function getAnnualTotal(monthlyPkr) {
    var monthly = toNumber(monthlyPkr);
    return monthly * 10;
  }

  function getAnnualSavings(monthlyPkr) {
    var monthly = toNumber(monthlyPkr);
    return monthly * 2;
  }

  function getPlanPricing(monthlyPkr) {
    var monthly = toNumber(monthlyPkr);
    return {
      monthly: monthly,
      annualMonthlyEquivalent: getAnnualMonthlyEquivalent(monthly),
      annualTotal: getAnnualTotal(monthly),
      annualSavings: getAnnualSavings(monthly)
    };
  }

  PKH.pricing = {
    getAnnualMonthlyEquivalent: getAnnualMonthlyEquivalent,
    getAnnualTotal: getAnnualTotal,
    getAnnualSavings: getAnnualSavings,
    getPlanPricing: getPlanPricing
  };
})(window);
