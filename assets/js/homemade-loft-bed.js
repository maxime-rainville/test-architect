/**
 * Marks the loft-bed photo whose data-color matches ?color=.
 * The gallery is the colour list. JSON-LD on the page is left alone.
 */
(function () {
  'use strict';

  var line = document.getElementById('selected-colour');
  var color = new URLSearchParams(window.location.search).get('color');
  if (!line || !color) {
    return;
  }

  // The figure already names the finish; an unknown query matches nothing.
  var figures = document.querySelectorAll('.project-gallery figure[data-color]');
  var match = null;
  Array.prototype.forEach.call(figures, function (figure) {
    if (figure.getAttribute('data-color') === color) {
      match = figure;
      figure.classList.add('is-selected');
    }
  });

  if (!match) {
    return;
  }

  var caption = match.querySelector('figcaption');
  var name = caption ? caption.textContent.split(',')[0].trim() : color;
  line.hidden = false;
  line.textContent = 'Selected colour: ' + name;
})();
