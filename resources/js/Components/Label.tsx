import React from 'react';

interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
    children: React.ReactNode;
}

export default function Label({ children, className = '', ...props }: LabelProps) {
    return (
        <label
            className={`block text-sm font-bold text-sky-400 ${className}`}
            {...props}
        >
            {children}
        </label>
    );
}
