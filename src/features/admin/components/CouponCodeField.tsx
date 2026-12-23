import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { BackendService } from '../../../services/backendService';
import { CouponQuote } from '../../../types';

interface Props {
    coupon: CouponQuote | null;
    onChange: (value: CouponQuote | null) => void;
    onBusyChange: (busy: boolean) => void;
}

export default function CouponCodeField({ coupon, onChange, onBusyChange }: Props) {
    const [code, setCode] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const apply = async () => {
        setBusy(true);
        onBusyChange(true);
        setError('');
        try {
            onChange(await BackendService.validateCoupon(code.trim()));
        } catch (err) {
            onChange(null);
            setError(err instanceof Error ? err.message : 'לא ניתן לאמת את הקופון');
        } finally {
            setBusy(false);
            onBusyChange(false);
        }
    };
    return <div className="space-y-2" dir="rtl">
        <label htmlFor="coupon-code" className="block font-bold text-slate-800 text-sm">הזן קוד קופון:</label>
        {coupon ? <div className="flex flex-wrap items-center gap-3 text-sm font-bold text-green-700 bg-green-50 rounded-xl p-3">
            <Check size={18} /> קיבלתם {coupon.discount}% הנחה
            <span dir="ltr">{coupon.code}</span>
            <button type="button" className="text-slate-600 underline mr-auto" onClick={() => { onChange(null); setCode(''); }}>הסרה</button>
        </div> : <div className="flex gap-2">
            <input id="coupon-code" dir="ltr" value={code} disabled={busy} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); if (code.trim() && !busy) void apply(); } }} onChange={e => { setCode(e.target.value.toUpperCase()); setError(''); }} placeholder="קוד קופון" className="min-w-0 flex-1 rounded-xl border border-slate-200 px-3 py-2" />
            <button type="button" disabled={busy || !code.trim()} onClick={apply} className="rounded-xl bg-cyan-600 text-white px-4 py-2 font-bold disabled:opacity-50">{busy ? 'בודק...' : 'החל קופון'}</button>
        </div>}
        <p className="text-xs text-slate-500">ניתן לממש קוד קופון אחד לכל אירוע.</p>
        {error && <p role="alert" className="text-red-600 text-sm">{error}</p>}
    </div>;
}
