/* Retain old Solutions URLs on static hosting, including audience deep links.
   The HTML page also has normal links for visitors without JavaScript. */
(function () {
  'use strict';
  var destinations = {
    'solution-audiences': 'feature-sections',
    'breeding': 'features-overview',
    'husbandry': 'bird-records',
    'veterinary': 'clinical',
    'organisations': 'operations'
  };
  var fragment = window.location.hash.slice(1);
  try { fragment = decodeURIComponent(fragment); } catch (error) { fragment = 'invalid-fragment'; }
  var target = new URL('features.html', window.location.href);
  target.search = window.location.search;
  if (Object.prototype.hasOwnProperty.call(destinations, fragment)) {
    target.hash = destinations[fragment];
  } else if (fragment) {
    target.hash = 'feature-sections';
  }
  window.location.replace(target.href);
})();
