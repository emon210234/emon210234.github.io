// <site-about>: the statement, then the plain facts.
customElements.define('site-about', class extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <h2 class="visually-hidden">About</h2>
      <p class="statement">My thesis model looked good on paper. Then I found the results weren't reliable, so I rebuilt the pipeline and asked where the gains really came from.</p>
      <p class="facts">Computer science graduate from Khulna University (CGPA 3.85/4.00, Distinction). I've automated core-banking workflows for two Bangladeshi banks, and I'm first author of a computer-vision manuscript in preparation.</p>`;
  }
});
