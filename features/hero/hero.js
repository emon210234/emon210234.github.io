// <site-hero>: the first screen.
customElements.define('site-hero', class extends HTMLElement {
  connectedCallback() {
    // the name is drawn twice (top and bottom of the cut), so the copies are hidden and the h1 is named by aria-label
    this.innerHTML = `
      <header>
        <div class="field"></div>
        <h1 class="name" aria-label="Emon Hossain">
          <span class="top" aria-hidden="true"><span>Emon</span><span>Hossain</span></span>
          <span class="cut bottom" aria-hidden="true"><span>Emon</span><span>Hossain</span></span>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line x1="-4" y1="66" x2="104" y2="38.5"/></svg>
        </h1>
        <div class="lede">
          <p>I build things that run, and I check that they're right.</p>
          <small>Computer-vision researcher and RPA developer, Dhaka</small>
        </div>
      </header>`;
  }
});
