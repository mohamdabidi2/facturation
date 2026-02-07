import React, { useState } from 'react';
import Sidebar from './Sidebar';
import { Menu } from 'lucide-react';

const Layout = ({ children }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="flex bg-gray-50 min-h-screen">
            <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

            <div className="flex-1 flex flex-col min-w-0">
                <header className="bg-white p-4 lg:p-6 shadow-sm flex justify-between items-center sticky top-0 z-30">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setIsSidebarOpen(true)}
                            className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                        >
                            <Menu size={24} />
                        </button>
                        <div className="hidden sm:block">
                            <h2 className="text-lg lg:text-xl font-semibold text-gray-800">Systeme de Facturation</h2>
                            <p className="text-xs lg:text-sm text-gray-500">Gérez vos factures et clients efficacement.</p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-2 lg:space-x-4">
                        <span className="hidden sm:inline text-gray-600 font-medium text-sm">Administrateur</span>
                        <div className="w-8 h-8 lg:w-10 lg:h-10 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center font-bold text-xs lg:text-base">
                            AD
                        </div>
                    </div>
                </header>

                <main className="p-4 lg:p-8 overflow-x-hidden">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default Layout;
