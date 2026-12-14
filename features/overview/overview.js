// <site-overview>: "At a glance" tiles.
// [class, label, title, line, href]; tiles without an href render as <div> so there are no dead links.
const OVERVIEW_TILES = [
  ['now', 'Working on now', 'Where do the accuracy gains come from?', 'Rebuilt my thesis pipeline and turned the paper into a controlled study: 11 runs, decision rules written before the results. First author, manuscript in preparation.', 'https://github.com/emon210234/camoxpert'],
  ['', 'Experience', 'RPA Developer', 'Core-banking bots for United Commercial Bank and Dhaka Bank.', ''],
  ['', 'Education', 'CGPA 3.85', 'B.Sc. in CSE, Khulna University, with Distinction.', ''],
  ['', 'Skills', 'Vision and automation', 'Python, PyTorch, OpenCV, UiPath, SQL, Linux.', ''],
  ['contact', 'Contact', 'Write to me', 'emonitf1530@gmail.com', 'mailto:emonitf1530@gmail.com'],
];

customElements.define('site-overview', class extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <section aria-labelledby="overview-heading">
        <h2 id="overview-heading">At a glance</h2>
        <div class="tiles">
          ${OVERVIEW_TILES.map(([cls, label, title, line, href]) => {
            const tag = href ? 'a' : 'div';
            return `<${tag} class="tile ${cls}"${href ? ` href="${href}"` : ''}><h3>${label}</h3><div><p class="title">${title}</p><p>${line}</p></div></${tag}>`;
          }).join('')}
        </div>
      </section>`;
  }
});
