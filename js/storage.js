(function (window) {
  'use strict';

  var PKH = window.PKH = window.PKH || {};

  var memoryStore = {};
  var storageAvailable = null;

  function isStorageAvailable() {
    if (storageAvailable !== null) return storageAvailable;
    var testKey = '__pkh_test__';
    try {
      window.localStorage.setItem(testKey, '1');
      window.localStorage.removeItem(testKey);
      storageAvailable = true;
    } catch (e) {
      storageAvailable = false;
    }
    return storageAvailable;
  }

  function get(key) {
    if (!key) return null;
    if (isStorageAvailable()) {
      try {
        var value = window.localStorage.getItem(key);
        return value === null ? null : value;
      } catch (e) {
        return Object.prototype.hasOwnProperty.call(memoryStore, key) ? memoryStore[key] : null;
      }
    }
    return Object.prototype.hasOwnProperty.call(memoryStore, key) ? memoryStore[key] : null;
  }

  function set(key, value) {
    if (!key) return false;
    var stringValue = String(value);
    if (isStorageAvailable()) {
      try {
        window.localStorage.setItem(key, stringValue);
        return true;
      } catch (e) {
        memoryStore[key] = stringValue;
        return false;
      }
    }
    memoryStore[key] = stringValue;
    return false;
  }

  PKH.storage = {
    get: get,
    set: set,
    isAvailable: isStorageAvailable
  };
})(window);
