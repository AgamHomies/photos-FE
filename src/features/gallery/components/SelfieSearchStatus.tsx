import React, { useEffect, useState } from 'react';
import { Camera, CheckCircle2 } from 'lucide-react';

interface SelfieSearchStatusProps {
    image: File | null;
    complete: boolean;
}

export const SelfieSearchStatus: React.FC<SelfieSearchStatusProps> = ({ image, complete }) => {
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [isDelayed, setIsDelayed] = useState(false);

    useEffect(() => {
        const timer = window.setTimeout(() => setIsDelayed(true), 15000);
        return () => window.clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (!image) return;
        const url = URL.createObjectURL(image);
        setPreviewUrl(url);
        return () => URL.revokeObjectURL(url);
    }, [image]);

    return (
        <div className="flex flex-col items-center" role="status" aria-live="polite">
            <div className="relative w-36 h-36 mb-6 p-2">
                <div className="relative w-full h-full rounded-full bg-[#F0EBE3] flex items-center justify-center overflow-hidden shadow-lg border-4 border-white">
                    <Camera className="w-10 h-10 text-[#C4A882]" aria-hidden="true" />
                    {previewUrl && (
                        <img
                            key={previewUrl}
                            src={previewUrl}
                            alt="הסלפי שנבחר"
                            className="absolute inset-0 w-full h-full object-cover"
                            onError={event => { event.currentTarget.hidden = true; }}
                        />
                    )}
                </div>
                <div
                    aria-hidden="true"
                    className={`absolute inset-0 rounded-full border-4 ${complete
                        ? 'border-green-500'
                        : 'border-[#E8DFD3] border-t-[#C4A882] border-r-[#C4A882] motion-safe:animate-spin'}`}
                />
                {complete && (
                    <CheckCircle2 aria-hidden="true" className="absolute -bottom-1 -right-1 w-9 h-9 text-green-600 bg-white rounded-full" />
                )}
            </div>
            <h3 className="text-2xl font-bold text-[#4A3B2C] mb-2">
                {complete ? 'החיפוש הסתיים!' : 'מעלים את התמונה...'}
            </h3>
            <p className="text-[#8B7355] min-h-[3rem]">
                {complete
                    ? 'מיד מציגים את התוצאות'
                    : isDelayed
                        ? 'עוד קצת סבלנות, עדיין מחפשים את התמונות שלך...'
                        : 'זה ייקח כ־10 שניות ✨'}
            </p>
        </div>
    );
};
