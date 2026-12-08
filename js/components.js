/* wrinkle-creams.com — Shared Nav & Footer Components */

const NAV_HTML = `
<a href="#main-content" class="skip-link">Skip to main content</a>
<header class="site-header" role="banner">
  <div class="container">
    <div class="header-inner">
      <a href="/" class="logo" aria-label="wrinkle-creams.com home">wrinkle<span>-creams</span>.com</a>
      <nav class="main-nav" aria-label="Main navigation">
        <ul>
          <li><a href="/start-here">Start Here</a></li>
          <li class="nav-dropdown">
            <a href="/best-wrinkle-creams">Wrinkle Creams</a>
            <ul class="nav-dropdown-menu">
              <li><a href="/best-wrinkle-creams">Best Wrinkle Creams</a></li>
              <li><a href="/retinol-wrinkle-creams">Retinol Creams</a></li>
              <li><a href="/eye-wrinkle-creams">Eye Creams</a></li>
              <li><a href="/neck-wrinkle-creams">Neck Creams</a></li>
              <li><a href="/wrinkle-creams-over-40">Over 40</a></li>
              <li><a href="/wrinkle-creams-over-50">Over 50</a></li>
              <li><a href="/wrinkle-creams-over-60">Over 60</a></li>
            </ul>
          </li>
          <li class="nav-dropdown">
            <a href="/wrinkle-cream-ingredients">Ingredients</a>
            <ul class="nav-dropdown-menu">
              <li><a href="/wrinkle-cream-ingredients">All Ingredients</a></li>
              <li><a href="/retinol-wrinkle-creams">Retinol</a></li>
              <li><a href="/fine-lines">Fine Lines</a></li>
              <li><a href="/forehead-wrinkles">Forehead Wrinkles</a></li>
            </ul>
          </li>
          <li class="nav-dropdown">
            <a href="/morning-skincare-routine">Routines</a>
            <ul class="nav-dropdown-menu">
              <li><a href="/morning-skincare-routine">Morning Routine</a></li>
              <li><a href="/night-skincare-routine">Night Routine</a></li>
              <li><a href="/wrinkle-prevention-tips">Prevention Tips</a></li>
            </ul>
          </li>
          <li class="nav-dropdown">
            <a href="/sensitive-skin-wrinkle-creams">Skin Types</a>
            <ul class="nav-dropdown-menu">
              <li><a href="/sensitive-skin-wrinkle-creams">Sensitive Skin</a></li>
              <li><a href="/dry-skin-wrinkle-creams">Dry Skin</a></li>
              <li><a href="/oily-combination-skin-wrinkle-creams">Oily / Combination</a></li>
            </ul>
          </li>
          <li><a href="/compare">Compare</a></li>
        </ul>
      </nav>
      <button class="nav-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>
  <div class="mobile-menu" id="mobile-menu" role="navigation" aria-label="Mobile navigation">
    <ul>
      <li><a href="/start-here">Start Here</a></li>
      <li class="mobile-menu-section">Wrinkle Creams</li>
      <li><a href="/best-wrinkle-creams">Best Wrinkle Creams</a></li>
      <li><a href="/retinol-wrinkle-creams">Retinol Creams</a></li>
      <li><a href="/eye-wrinkle-creams">Eye Creams</a></li>
      <li><a href="/neck-wrinkle-creams">Neck Creams</a></li>
      <li><a href="/wrinkle-creams-over-40">Over 40</a></li>
      <li><a href="/wrinkle-creams-over-50">Over 50</a></li>
      <li><a href="/wrinkle-creams-over-60">Over 60</a></li>
      <li class="mobile-menu-section">Ingredients & Guides</li>
      <li><a href="/wrinkle-cream-ingredients">All Ingredients</a></li>
      <li><a href="/fine-lines">Fine Lines</a></li>
      <li><a href="/forehead-wrinkles">Forehead Wrinkles</a></li>
      <li><a href="/wrinkle-cream-myths">Myths Busted</a></li>
      <li class="mobile-menu-section">Routines & Skin Types</li>
      <li><a href="/morning-skincare-routine">Morning Routine</a></li>
      <li><a href="/night-skincare-routine">Night Routine</a></li>
      <li><a href="/wrinkle-prevention-tips">Prevention Tips</a></li>
      <li><a href="/sensitive-skin-wrinkle-creams">Sensitive Skin</a></li>
      <li><a href="/dry-skin-wrinkle-creams">Dry Skin</a></li>
      <li><a href="/oily-combination-skin-wrinkle-creams">Oily / Combination</a></li>
      <li class="mobile-menu-section">About</li>
      <li><a href="/about">About Us</a></li>
      <li><a href="/editorial-policy">Editorial Policy</a></li>
      <li><a href="/affiliate-disclosure">Affiliate Disclosure</a></li>
      <li><a href="/contact">Contact</a></li>
    </ul>
  </div>
</header>
`;

const FOOTER_HTML = `
<div class="newsletter-section">
  <div class="container">
    <span class="section-label" style="justify-content:center;display:flex;">Stay informed</span>
    <h2>Skincare advice, straight to your inbox</h2>
    <p>Honest ingredient guides, routine tips, and product updates — no spam, no scare tactics.</p>
    <form class="newsletter-form" onsubmit="handleNewsletterSubmit(event)" aria-label="Newsletter signup">
      <input type="email" name="email" required placeholder="Your email address" aria-label="Email address" autocomplete="email">
      <button type="submit" class="btn btn-primary">Subscribe</button>
    </form>
    <p class="newsletter-note">We respect your privacy. Unsubscribe at any time.</p>
  </div>
</div>
<footer class="site-footer" role="contentinfo">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="/" class="logo">wrinkle<span style="color:var(--rose)">-creams</span>.com</a>
        <p style="margin-top:0.75rem">Honest, ingredient-led wrinkle cream advice for women who want healthier-looking skin — without the hype.</p>
        <p style="margin-top:0.75rem;font-size:0.78rem;color:rgba(255,255,255,0.4)">Not medical advice. Always consult a qualified professional for skin health concerns.</p>
      </div>
      <div class="footer-col">
        <h5>Guides</h5>
        <ul>
          <li><a href="/start-here">Start Here</a></li>
          <li><a href="/best-wrinkle-creams">Best Wrinkle Creams</a></li>
          <li><a href="/wrinkle-cream-ingredients">Ingredients Guide</a></li>
          <li><a href="/wrinkle-cream-myths">Myths Busted</a></li>
          <li><a href="/wrinkle-creams-pregnancy">Pregnancy &amp; Wrinkle Creams</a></li>
          <li><a href="/wrinkle-prevention-tips">Prevention Tips</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h5>By Concern</h5>
        <ul>
          <li><a href="/fine-lines">Fine Lines</a></li>
          <li><a href="/eye-wrinkle-creams">Eye Wrinkles</a></li>
          <li><a href="/neck-wrinkle-creams">Neck Wrinkles</a></li>
          <li><a href="/forehead-wrinkles">Forehead Lines</a></li>
          <li><a href="/retinol-wrinkle-creams">Retinol Creams</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h5>About</h5>
        <ul>
          <li><a href="/about">About Us</a></li>
          <li><a href="/editorial-policy">Editorial Policy</a></li>
          <li><a href="/affiliate-disclosure">Affiliate Disclosure</a></li>
          <li><a href="/contact">Contact</a></li>
          <li><a href="/compare">Compare Products</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2024 wrinkle-creams.com. All rights reserved.</span>
      <span>
        <a href="/affiliate-disclosure">Affiliate Disclosure</a> ·
        <a href="/editorial-policy">Editorial Policy</a> ·
        <a href="/about">About</a>
      </span>
    </div>
  </div>
</footer>
`;

function injectComponents() {
  const navEl = document.getElementById('site-nav');
  const footerEl = document.getElementById('site-footer');
  if (navEl) navEl.outerHTML = NAV_HTML;
  if (footerEl) footerEl.outerHTML = FOOTER_HTML;

  // Mark active nav link
  const path = window.location.pathname;
  document.querySelectorAll('.main-nav a, .mobile-menu a').forEach(a => {
    if (a.getAttribute('href') === path || a.getAttribute('href') === path.replace('.html','')) {
      a.classList.add('active');
      a.setAttribute('aria-current', 'page');
    }
  });

  // Mobile menu toggle
  document.addEventListener('click', e => {
    const toggle = e.target.closest('.nav-toggle');
    const menu = document.getElementById('mobile-menu');
    if (toggle && menu) {
      const open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
    }
  });
}

document.addEventListener('DOMContentLoaded', injectComponents);


// Sends form submissions by email via Web3Forms (delivered to the site owner's inbox).
function sendEnquiry(subject, fields) {
  var payload = {
    access_key: "0b9b238e-5ee1-4083-ad69-bebca07c985a",
    subject: subject + " - " + location.hostname,
    from_name: location.hostname + " website",
    site: location.hostname,
    page: location.href
  };
  Object.keys(fields).forEach(function (k) { if (fields[k]) payload[k] = String(fields[k]); });
  return fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload)
  }).then(function (r) { return r.json().then(function (j) { return r.ok && j.success !== false; }); })
    .catch(function () { return false; });
}

function handleNewsletterSubmit(e) {
  e.preventDefault();
  var form = e.target;
  var email = form.querySelector('input[type="email"]').value.trim();
  if (!email) return;
  var btn = form.querySelector('button');
  btn.disabled = true;
  sendEnquiry("Newsletter signup", { email: email }).then(function (ok) {
    btn.disabled = false;
    if (ok) form.outerHTML = '<p class="newsletter-note" role="status">Thank you — you are subscribed.</p>';
    else alert("Sorry, that didn't work. Please try again.");
  });
}
