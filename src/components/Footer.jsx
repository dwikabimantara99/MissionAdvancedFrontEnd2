import { ChevronRight, Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import Logo from "./Logo.jsx";

const footerLinks = ["Perusahaan", "Perusahaan", "Komunitas"];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <Logo />
          <h2>Gali Potensi Anda Melalui Pembelajaran Video di hariesok.id!</h2>
          <p>Jl. Usman Effendi No. 50 Lowokwaru, Malang</p>
          <p>+62-877-7123-1234</p>
        </div>

        <div className="footer-links">
          {footerLinks.map((item, index) => (
            <a href="#home" key={`${item}-${index}`}>
              {item}
              <ChevronRight size={22} />
            </a>
          ))}
        </div>

        <div className="socials" aria-label="Media sosial">
          <a href="#home" aria-label="LinkedIn">
            <Linkedin size={24} />
          </a>
          <a href="#home" aria-label="Facebook">
            <Facebook size={24} />
          </a>
          <a href="#home" aria-label="Instagram">
            <Instagram size={24} />
          </a>
          <a href="#home" aria-label="Twitter">
            <Twitter size={24} />
          </a>
        </div>

        <p className="copyright">@2023 Gerobak Sayur All Rights Reserved.</p>
      </div>
    </footer>
  );
}
