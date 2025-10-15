
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import ResultDisplay from './components/ResultDisplay';
import Spinner from './components/Spinner';
import { recognizeCargo } from './services/geminiService';
import type { RecognitionItem } from './types';

const App: React.FC = () => {
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [recognitionResult, setRecognitionResult] = useState<RecognitionItem[] | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleImageChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            setImageFile(file);
            setImageUrl(URL.createObjectURL(file));
            setRecognitionResult(null);
            setError(null);
        }
    }, []);

    const handleRecognizeClick = async () => {
        if (!imageFile) {
            setError('请先选择一张图片。');
            return;
        }

        setIsLoading(true);
        setError(null);
        setRecognitionResult(null);

        try {
            const result = await recognizeCargo(imageFile);
            setRecognitionResult(result);
        } catch (err: any) {
            setError(err.message || '识别过程中发生未知错误。');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 font-sans">
            <Header />
            <main className="container mx-auto px-4 py-8">
                <div className="max-w-4xl mx-auto bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl">
                    <p className="text-center text-slate-600 dark:text-slate-300 mb-6">
                        上传一张包含“三全”品牌产品的图片，我们的人工智能将自动识别并列出详细信息。
                    </p>
                    <ImageUploader imageUrl={imageUrl} onImageChange={handleImageChange} />

                    {imageFile && (
                        <div className="text-center mt-8">
                            <button
                                onClick={handleRecognizeClick}
                                disabled={isLoading}
                                className="px-8 py-3 bg-blue-600 text-white font-bold rounded-lg shadow-md hover:bg-blue-700 disabled:bg-slate-400 disabled:cursor-not-allowed transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
                            >
                                {isLoading ? '识别中...' : '开始识别'}
                            </button>
                        </div>
                    )}
                </div>

                <div className="mt-8">
                    {isLoading && <Spinner />}
                    {error && (
                        <div className="max-w-4xl mx-auto text-center p-4 bg-red-100 dark:bg-red-900 border border-red-400 dark:border-red-700 text-red-700 dark:text-red-200 rounded-lg">
                            {error}
                        </div>
                    )}
                    {recognitionResult && <ResultDisplay results={recognitionResult} />}
                </div>
            </main>
            <footer className="text-center py-4 text-sm text-slate-500 dark:text-slate-400">
                <p>&copy; {new Date().getFullYear()} 三全货物智能识别系统. All Rights Reserved.</p>
            </footer>
        </div>
    );
};

export default App;
