import Button from "./Button.jsx";

export default function Newsletter() {
  return (
    <section className="newsletter">
      <div className="newsletter-content">
        <span>NEWSLETTER</span>
        <h2>Mau Belajar Lebih Banyak?</h2>
        <p>
          Daftarkan dirimu untuk mendapatkan informasi terbaru dan penawaran
          spesial dari program-program terbaik harisenin.com
        </p>
        <form className="newsletter-form">
          <input type="email" placeholder="Masukkan Emailmu" aria-label="Email newsletter" />
          <Button variant="accent" type="submit">
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  );
}
