export default function InputField({ label, helper, ...props }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input {...props} />
      {helper ? <small>{helper}</small> : null}
    </label>
  );
}
