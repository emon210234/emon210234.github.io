// <site-contact>: the footer.
customElements.define('site-contact', class extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <footer>
        <h2>Want to talk?</h2>
        <a class="email" href="mailto:emonitf1530@gmail.com">emonitf1530@gmail.com</a>
        <ul class="links">
          <li><a href="https://github.com/emon210234">GitHub</a></li>
          <li><a href="https://www.linkedin.com/in/m-m-emon-hossain-5404b8336/">LinkedIn</a></li>
        </ul>
        <p class="fine">Dhaka, Bangladesh (UTC+6). Happy to cover US or EU hours.</p>
      </footer>`;
  }
});
