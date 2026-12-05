export default function Field({ label, className = "", ...props }) {
  return (
    <label className={`flex flex-col gap-1.5 ${className}`}>
      <span className="text-sm font-semibold text-muted">{label}</span>
      <input className="field" autoComplete="off" {...props} />
    </label>
  );
}
