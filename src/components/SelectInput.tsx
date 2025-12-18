import React from "react";


interface Props {
label: string;
value: string;
options: string[];
error?: string;
onChange: (value: string) => void;
}

export const SelectInput: React.FC<Props> = ({ label, value, options, error, onChange }) => (
<div>
<label className="block text-sm">{label}</label>
<select
className="w-full border rounded-xl p-2"
value={value}
onChange={(e) => onChange(e.target.value)}
>
<option value="">Select</option>
{options.map((o) => (
<option key={o} value={o}>{o}</option>
))}
</select>
{error && <p className="text-red-500 text-sm">{error}</p>}
</div>
);