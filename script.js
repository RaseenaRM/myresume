// js/script.js
// Small interactions: year stamps, tiny jQuery flourish (if jQuery loaded)

(function(){
  // inject current year into footers
  const y = new Date().getFullYear();
  document.getElementById('year')?.textContent = y;
  document.getElementById('year2')?.textContent = y;

  // tiny jQuery flourish: clickable headings pulse
  if (window.jQuery) {
    (function($){
      $('h1, h2, .section-title').on('click', function(){
        $(this).fadeOut(120).fadeIn(220);
      });
    })(jQuery);
  }
})();
