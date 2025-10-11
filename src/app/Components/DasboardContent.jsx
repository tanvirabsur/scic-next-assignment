import React, { useState } from 'react';

const DasboardContent = () => {
    const [isDarkMode, setIsDarkMode] = useState(false);
    return (
        <div className="flex-1 overflow-auto">
            <div className={`p-8 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
                <div className={`rounded-lg p-8 text-center ${isDarkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                    <h1 className={`text-3xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                        Welcome to Your Dashboard
                    </h1>
                    <p className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>
                        Click the menu items to navigate through your store management dashboard.
                        The sidebar is fully responsive and will adapt to different screen sizes.
                    </p>
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-blue-50'}`}>
                            <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Total Sales</p>
                            <p className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-blue-600'}`}>$12,450</p>
                        </div>
                        <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-green-50'}`}>
                            <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Total Orders</p>
                            <p className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-green-600'}`}>156</p>
                        </div>
                        <div className={`p-4 rounded-lg ${isDarkMode ? 'bg-gray-700' : 'bg-purple-50'}`}>
                            <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Total Customers</p>
                            <p className={`text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-purple-600'}`}>842</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DasboardContent;