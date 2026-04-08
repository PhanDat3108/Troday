import type { ButtonProps } from "../types/ui.type";
import React from "react";
export function Button({ text, type = "button" }: ButtonProps) {
    return (
        <button type={type} style={{ padding: '12px', width: '100%', cursor: 'pointer', backgroundColor: '#0056b3', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold' }}>
            {text}
        </button>
    )
}