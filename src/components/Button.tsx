import React from "react";


export const Button: React.FC<{ onClick: () => void }> = ({ onClick }) => (
<button
onClick={onClick}
className="w-full bg-blue-500 text-white rounded-xl p-2"
>
OK
</button>
);