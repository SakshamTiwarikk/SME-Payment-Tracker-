// frontend/components/FormInput.js
export default function FormInput({ label, type, value, onChange }) {
  return (
    <div className="mb-4">
      <label className="block font-medium">{label}:</label>
      <input 
        className="mt-1 p-2 border rounded w-full"
        type={type} value={value} onChange={onChange} 
      />
    </div>
  );
}
