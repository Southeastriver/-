
import React from 'react';

const Spinner = () => (
    <div className="flex justify-center items-center p-8">
        <div className="w-12 h-12 border-4 border-blue-500 border-dashed rounded-full animate-spin border-t-transparent"></div>
        <p className="ml-4 text-slate-600 dark:text-slate-300">正在智能分析中，请稍候...</p>
    </div>
);

export default Spinner;
