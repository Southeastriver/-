
import React from 'react';
import type { RecognitionItem } from '../types';

interface ResultDisplayProps {
    results: RecognitionItem[];
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ results }) => {
    if (results.length === 0) {
        return (
            <div className="text-center p-8 mt-6 bg-white dark:bg-slate-800 rounded-lg shadow-md">
                <p className="text-slate-600 dark:text-slate-300">图片中未识别到任何有效的三全货物。</p>
            </div>
        );
    }

    return (
        <div className="w-full max-w-4xl mx-auto mt-8">
            <h2 className="text-2xl font-semibold text-slate-800 dark:text-slate-200 mb-4 text-center">识别结果</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.map((item, index) => (
                    <div key={index} className="bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
                        <div className="p-6">
                            <div className="flex justify-between items-start">
                                <h3 className="text-lg font-bold text-blue-800 dark:text-blue-300">{item.itemName}</h3>
                                <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm font-semibold px-3 py-1 rounded-full">
                                    数量: {item.quantity}
                                </span>
                            </div>
                            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">{item.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ResultDisplay;
