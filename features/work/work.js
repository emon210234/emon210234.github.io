// <site-work>: the "Selected work" list.
const WORK = [
  ['CamoXpert', 'Research, first author', 'https://github.com/emon210234/camoxpert'],
  ['Core-banking bots', 'RPA, two banks', null], // client work, not public
  ['Okta SCIM lab', 'Identity, Python', 'https://github.com/emon210234/okta-scim-lab'],
  ['Red Light, Green Light', 'Robot, OpenCV', null],
  ['Graveland', 'Game jam, Unreal', 'https://muntaseer-sazid.itch.io/graveland-a-knightmare-abyss'],
];

customElements.define('site-work', class extends HTMLElement {
  connectedCallback() {
    const row = (name, kind) => `<span class="t">${name}</span><span class="k">${kind}</span>`;
    this.innerHTML = `
      <section aria-labelledby="work-heading">
        <h2 id="work-heading">Selected work</h2>
        <ul>
          ${WORK.map(([name, kind, href]) => `<li>${href
            ? `<a class="row" href="${href}">${row(name, kind)}</a>`
            : `<div class="row">${row(name, kind)}</div>`}</li>`).join('')}
        </ul>
      </section>`;
  }
});
