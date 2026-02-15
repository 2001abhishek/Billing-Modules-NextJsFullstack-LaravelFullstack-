import React from 'react';

function FormInput({ label, required, ...props }) {
    return (
        <div className="flex-1 min-w-[200px]">
            <label className="block text-sm font-medium text-gray-600 mb-1">
                {label} {required && '*'}
            </label>
            <input
                {...props}
                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            />
        </div>
    );
}

export default FormInput;
