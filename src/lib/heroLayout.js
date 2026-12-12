// ---------------------------------------------------------------
// heroLayout.js
// A tiny helper file shared by the home page animation strip (the top
// 30% of the screen) and every "jump to a section" link on the site.
//
// Why do we need it?
// While the strip is on screen it covers the top 30% of the window,
// so when we jump to a section we have to stop the scroll a little
// earlier, otherwise the top of that section would hide under the strip.
// ---------------------------------------------------------------

// how many pixels of scrolling it takes to finish the whole story
// (the strip component sets this when it appears, and resets it to 0 when it goes away)
let heroScrollDistance = 0;

export function setHeroScrollDistance(pixels) {
  heroScrollDistance = pixels;
}

export function getHeroScrollDistance() {
  return heroScrollDistance;
}

// the real height (in pixels) of the strip right now.
// We measure the empty "spacer" that sits under the strip, because it is exactly as tall.
export function getHeroHeight() {
  const spacer = document.getElementById('hero-spacer');
  return spacer ? spacer.offsetHeight : 0;
}

// scroll the page to a section by its id, so that the section is fully visible
export function scrollToSection(id, behavior = 'smooth') {
  const el = document.getElementById(id);
  if (!el) return;

  // where the section starts, counted from the very top of the page
  const sectionTop = el.getBoundingClientRect().top + window.scrollY;
  const heroHeight = getHeroHeight();

  // if we are on a page without the strip (or the strip is already finished), just go to the section
  if (!heroHeight || !heroScrollDistance) {
    window.scrollTo({ top: Math.max(0, sectionTop), behavior });
    return;
  }

  // the scroll position that puts the section right under the strip
  const underStrip = sectionTop - heroHeight;

  // if that position is still inside the story, use it (strip stays, section is fully visible below it)
  // otherwise the strip will be gone by then, so we can go straight to the top of the section
  const target = underStrip <= heroScrollDistance ? underStrip : sectionTop;
  window.scrollTo({ top: Math.max(0, target), behavior });
}
