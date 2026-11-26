interface Props {
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  textarea?: boolean; //para textos largos
}

const FormField = ({ label, type = "text", value, onChange, error, textarea }: Props) => (
  <div className="mb-4">
    <label className="block text-sm">{label}</label>
    {textarea ? (
      <textarea value={value} onChange={(e) => onChange(e.target.value)}
        className="w-full rounded border px-3 py-2" rows={3} />
    ) : (
      <input type={type} value={value} onChange={(e) => onChange(e.target.value)}
        className="w-full rounded border px-3 py-2" />
    )}
    {error && <p className="text-sm text-red-600">{error}</p>}
  </div>
);

export default FormField;
