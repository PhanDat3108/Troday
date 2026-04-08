import React from 'react';
import type { SelectProps } from '../types/ui.type'; // Gọi khuôn từ kho

export default function Select({ name, value, options, onChange }: SelectProps) {
    return (
        <div style={{ marginBottom: '15px' }}>
            <select
                name={name} value={value} onChange={onChange}
                style={{ padding: '10px', width: '100%', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #ccc', backgroundColor: 'white', cursor: 'pointer' }}
            >
                {options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
        </div>
    );
}