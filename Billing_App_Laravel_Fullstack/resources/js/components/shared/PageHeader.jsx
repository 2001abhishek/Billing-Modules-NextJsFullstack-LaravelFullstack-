import React from 'react';

function PageHeader({ title, children }) {
    return (
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
            {children}
        </div>
    );
}

export default PageHeader;
