import React from "react";


interface Props {
value: string;
error?: string;
onChange: (value: "male" | "female") => void;
}

export const CheckBox: React.FC<Props> = ({ value, error, onChange }) => (
<div>
<label className="block text-sm mb-1">Gender</label>
<div className="flex gap-4">
<label className="flex items-center gap-1">
<input
type="radio"
checked={value === "male"}
onChange={() => onChange("male")}
/>
Male
</label>
<label className="flex items-center gap-1">
<input
type="radio"
checked={value === "female"}
onChange={() => onChange("female")}
/>
Female
</label>
</div>
{error && <p className="text-red-500 text-sm">{error}</p>}
</div>
);