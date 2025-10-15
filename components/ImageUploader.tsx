
import React from 'react';
import { UploadIcon } from './IconComponents';

interface ImageUploaderProps {
    imageUrl: string | null;
    onImageChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ imageUrl, onImageChange }) => {
    return (
        <div className="w-full max-w-2xl mx-auto mt-8">
            <label
                htmlFor="file-upload"
                className="relative cursor-pointer bg-white dark:bg-slate-800 rounded-lg border-2 border-dashed border-slate-300 dark:border-slate-600 flex justify-center items-center w-full h-80 hover:border-blue-500 dark:hover:border-blue-400 transition-colors"
            >
                {imageUrl ? (
                    <img src={imageUrl} alt="上传预览" className="object-contain h-full w-full rounded-lg" />
                ) : (
                    <div className="text-center p-4">
                        <UploadIcon />
                        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                            <span className="font-semibold text-blue-600 dark:text-blue-400">点击上传</span> 或拖拽图片到这里
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-500">支持 PNG, JPG, WEBP 等格式</p>
                    </div>
                )}
                <input
                    id="file-upload"
                    name="file-upload"
                    type="file"
                    className="sr-only"
                    accept="image/*"
                    onChange={onImageChange}
                />
            </label>
        </div>
    );
};

export default ImageUploader;
