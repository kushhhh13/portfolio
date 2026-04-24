import React from "react";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__col">
          <p className="eyebrow">Colophon</p>
          <p className="footer__text">
            Set in <em>Fraunces</em> and <em>Inter&nbsp;Tight</em>. Built with
            React &amp; React Router. Hosted on GitHub Pages.
          </p>
        </div>

        <div className="footer__col">
          <p className="eyebrow">Reach out</p>
          <p className="footer__text">
            <a href="mailto:singhkushpreetsandhu@gmail.com">
              singhkushpreetsandhu@gmail.com
            </a>
            <br />
            <a href="tel:+917207137051">+91 72071 37051</a>
          </p>
        </div>

        <div className="footer__col footer__col--end">
          <p className="eyebrow">Made in</p>
          <p className="footer__text">
            Hyderabad, India · © {year}
            <br />
            <span className="footer__faint">All rights, and a few wrongs, reserved.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
