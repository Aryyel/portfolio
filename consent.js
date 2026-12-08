(function () {
  var KEY = 'sc-cookie-consent';
  var PIXEL_ID = '4731655253782758';

  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadPixel() {
    if (window.fbq) return;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', PIXEL_ID);
    fbq('track', 'PageView');
  }

  var banner;
  function showBanner() {
    if (banner) { banner.classList.add('open'); return; }
    banner = document.createElement('div');
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-live', 'polite');
    banner.setAttribute('aria-label', 'Cookie consent');
    banner.innerHTML =
      '<p class="cookie-text">We use cookies, including the Meta Pixel, to measure visits and the results of our ads. ' +
      'Nothing is tracked unless you accept. You can change your choice anytime under “Cookie settings” in the footer.</p>' +
      '<div class="cookie-actions">' +
      '<button type="button" class="btn-ghost cookie-btn" data-choice="denied">Decline</button>' +
      '<button type="button" class="btn-primary cookie-btn" data-choice="granted">Accept</button>' +
      '</div>';
    banner.addEventListener('click', function (e) {
      var choice = e.target.getAttribute && e.target.getAttribute('data-choice');
      if (!choice) return;
      var wasGranted = get() === 'granted';
      set(choice);
      banner.classList.remove('open');
      if (choice === 'granted') loadPixel();
      else if (wasGranted) location.reload(); // unload the pixel already running
    });
    document.body.appendChild(banner);
    requestAnimationFrame(function () { banner.classList.add('open'); });
  }

  function init() {
    var c = get();
    if (c === 'granted') loadPixel();
    else if (c !== 'denied') showBanner();
    document.querySelectorAll('[data-cookie-settings]').forEach(function (el) {
      el.addEventListener('click', showBanner);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
