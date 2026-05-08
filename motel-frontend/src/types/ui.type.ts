import React from "react";
import type { ReactNode } from "react";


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

export interface ColumnDef<T> {
    header: string; 
    accessorKey?: keyof T; 

    
    render?: (item: T) => ReactNode;
}


export interface TableProps<T> {
    columns: ColumnDef<T>[]; 
    data: T[];             
    isLoading?: boolean;     
    emptyMessage?: string;   
}
export type { InputProps, ButtonProps, OptionType, SelectProps }