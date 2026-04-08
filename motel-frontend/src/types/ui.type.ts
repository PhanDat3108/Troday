import React from "react";


interface InputProps {
    type: string;
    name: string;
    placeholder: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    required?: boolean;
}
interface ButtonProps {
    text: string;
    type?: "button" | "submit" | "reset";
}
interface OptionType {
    value: string;
    label: string;
}
interface SelectProps {
    name: string;
    value: string;
    options: OptionType[];
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}
export type { InputProps, ButtonProps, OptionType, SelectProps }