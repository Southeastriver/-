
import React from 'react';
import { SanquanLogo } from './IconComponents';

const Header = () => (
    <header className="w-full text-center py-6 bg-white dark:bg-slate-800 shadow-md">
        <div className="flex items-center justify-center gap-4">
            <SanquanLogo />
            <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">
                三全货物智能识别系统
            </h1>
        </div>
    </header>
);

export default Header;
