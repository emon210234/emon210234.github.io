// <site-navbar>: top navigation.
const NAV_LINKS = [
  ['About', '#about'],
  ['Overview', '#overview'],
  ['Work', '#work'],
  ['Contact', '#contact'],
];

customElements.define('site-navbar', class extends HTMLElement {
  connectedCallback() {
    const home = this.getAttribute('home') ?? '';
    this.innerHTML = `
      <nav aria-label="Main">
        <a class="brand" href="${home}#top">Emon Hossain</a>
        <button class="toggle" type="button" aria-expanded="false" aria-controls="nav-links">Menu</button>
        <ul id="nav-links">
          ${NAV_LINKS.map(([label, href]) => `<li><a href="${home}${href}">${label}</a></li>`).join('')}
        </ul>
      </nav>`;
    const toggle = this.querySelector('.toggle');
    const setOpen = open => toggle.setAttribute('aria-expanded', String(open));
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    // on mobile, close the menu once a link is picked
    this.querySelector('ul').addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
  }
});
