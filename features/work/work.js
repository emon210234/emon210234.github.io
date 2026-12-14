// <site-work>: the "Selected work" list.
const WORK = [
  ['CamoXpert', 'Research, first author', 'https://github.com/emon210234/camoxpert'],
  ['Core-banking bots', 'RPA, two banks', 'project.html?p=core-banking'],
  ['Okta SCIM lab', 'Identity, Python', 'project.html?p=okta-scim-lab'],
  ['C++ lexer', 'Compiler, Python', 'project.html?p=cpp-lexer'],
  ['Red Light, Green Light', 'Vision game, Python', 'project.html?p=red-light'],
  ['ProductivityCraft', 'Desktop app, Java', 'project.html?p=productivitycraft'],
  ['Landing pages', 'Front-end, five pages', 'project.html?p=landing-pages'],
  ['Graveland', 'Game jam, Unreal', 'project.html?p=graveland'],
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
