import type { InputProps } from "../types/ui.type";
import React from "react";

function Input({ type, name, placeholder, value, onChange, required }: InputProps) {
    return (
        <div style={{ marginBottom: '15px' }}>
            <input
                type={type} name={name} placeholder={placeholder}
                value={value} onChange={onChange} required={required}
                style={{ padding: '10px', width: '100%', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #ccc' }}
            />
        </div>
    )
}
export default Input;