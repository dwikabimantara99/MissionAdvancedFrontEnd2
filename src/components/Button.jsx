export default function Button({
  children,
  variant = "primary",
  className = "",
  type = "button",
  ...props
}) {
  return (
    <button className={`btn btn--${variant} ${className}`} type={type} {...props}>
      {children}
    </button>
  );
}
