import { Eye, LockKeyhole, Mail, Phone, UserRound } from "lucide-react";
import Button from "./Button.jsx";
import Header from "./Header.jsx";
import InputField from "./InputField.jsx";
import Logo from "./Logo.jsx";

const copy = {
  login: {
    title: "Masuk ke Akun",
    subtitle: "Yuk, lanjutkan belajar dan capai tujuanmu hari ini.",
    cta: "Masuk",
    switchText: "Belum punya akun?",
    switchHref: "#register",
    switchLabel: "Daftar"
  },
  register: {
    title: "Pendaftaran Akun",
    subtitle: "Yuk, daftarkan akunmu sekarang juga!",
    cta: "Daftar",
    switchText: "Sudah punya akun?",
    switchHref: "#login",
    switchLabel: "Masuk"
  }
};

export default function AuthPage({ mode }) {
  const isRegister = mode === "register";
  const content = copy[mode];

  return (
    <div className="auth-shell">
      <Header />
      <main className="auth-main">
        <section className="auth-visual" aria-label="VideoBelajar">
          <Logo size="lg" />
          <h1>Gali Potensi Anda Melalui Pembelajaran Video Interaktif</h1>
          <p>
            Pilih kelas terbaik, belajar fleksibel, dan tingkatkan kemampuan
            bersama mentor profesional.
          </p>
        </section>

        <section className="auth-card" aria-labelledby="auth-title">
          <div className="auth-heading">
            <h2 id="auth-title">{content.title}</h2>
            <p>{content.subtitle}</p>
          </div>

          <form className="auth-form" onSubmit={(event) => event.preventDefault()}>
            {isRegister ? (
              <div className="input-with-icon">
                <UserRound size={18} />
                <InputField label="Nama Lengkap" placeholder="Masukkan nama lengkap" />
              </div>
            ) : null}

            <div className="input-with-icon">
              <Mail size={18} />
              <InputField label="E-Mail" placeholder="Masukkan email" type="email" />
            </div>

            {isRegister ? (
              <div className="phone-row">
                <label className="field country-field">
                  <span>No. HP</span>
                  <select defaultValue="+62" aria-label="Kode negara">
                    <option value="+62">+62</option>
                    <option value="+60">+60</option>
                    <option value="+65">+65</option>
                  </select>
                </label>
                <div className="input-with-icon phone-input">
                  <Phone size={18} />
                  <InputField label="Nomor Telepon" placeholder="81234567890" />
                </div>
              </div>
            ) : null}

            <div className="input-with-icon">
              <LockKeyhole size={18} />
              <InputField label="Kata Sandi" placeholder="Masukkan kata sandi" type="password" />
              <Eye className="field-action" size={18} />
            </div>

            {isRegister ? (
              <div className="input-with-icon">
                <LockKeyhole size={18} />
                <InputField
                  label="Konfirmasi Kata Sandi"
                  placeholder="Ulangi kata sandi"
                  type="password"
                />
                <Eye className="field-action" size={18} />
              </div>
            ) : (
              <a className="forgot-link" href="#login">
                Lupa password?
              </a>
            )}

            <Button variant="primary" type="submit">
              {content.cta}
            </Button>
            <Button
              variant="secondary"
              type="button"
              onClick={() => {
                window.location.hash = isRegister ? "login" : "register";
              }}
            >
              {isRegister ? "Masuk" : "Daftar"}
            </Button>

            <div className="divider">
              <span>atau</span>
            </div>

            <Button variant="ghost" type="button" className="sso-button">
              <span className="google-mark">G</span>
              {content.cta} dengan Google
            </Button>
          </form>

          <p className="auth-switch">
            {content.switchText} <a href={content.switchHref}>{content.switchLabel}</a>
          </p>
        </section>
      </main>
    </div>
  );
}
