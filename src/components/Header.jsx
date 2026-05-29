import { Menu, Search } from "lucide-react";
import Logo from "./Logo.jsx";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo />
        <nav className="desktop-nav" aria-label="Navigasi utama">
          <a href="#home">Kategori</a>
          <a href="#home">Produk</a>
          <a href="#home">Testimoni</a>
        </nav>
        <label className="header-search">
          <Search size={18} aria-hidden="true" />
          <input type="search" placeholder="Cari kelas favoritmu" />
        </label>
        <div className="header-actions">
          <a className="login-link" href="#login">
            Login
          </a>
          <a className="register-link" href="#register">
            Daftar
          </a>
        </div>
        <button className="icon-button mobile-menu" aria-label="Buka menu">
          <Menu size={28} />
        </button>
      </div>
    </header>
  );
}
