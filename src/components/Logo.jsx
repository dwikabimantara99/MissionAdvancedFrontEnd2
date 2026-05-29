export default function Logo({ size = "md" }) {
  return (
    <a className={`logo logo--${size}`} href="#home" aria-label="VideoBelajar home">
      <span>video</span>
      <span>belajar</span>
    </a>
  );
}
