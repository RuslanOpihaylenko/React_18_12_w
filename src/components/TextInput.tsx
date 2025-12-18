import React from "react";


interface Props {
label: string;
value: string;
error?: string;
onChange: (value: string) => void;
}


export const TextInput: React.FC<Props> = ({ label, value, error, onChange }) => (
<div>
<label className="block text-sm">{label}</label>
<input
className="w-full border rounded-xl p-2"
value={value}
onChange={(e) => onChange(e.target.value)}
/>
{error && <p className="text-red-500 text-sm">{error}</p>}
</div>
);