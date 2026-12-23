import React, { useEffect, useState } from 'react';
import SuperAdminService from '../../services/superAdminService';
import { PhotographerCoupon } from '../../types';

export default function PhotographerCouponPanel({ photographerId }: { photographerId: number }) {
    const [coupon, setCoupon] = useState<PhotographerCoupon | null>(null);
    const [code, setCode] = useState('');
    const [discount, setDiscount] = useState(20);
    const [active, setActive] = useState(true);
    const [busy, setBusy] = useState(true);
    const [message, setMessage] = useState('');
    const populate = (value: PhotographerCoupon) => {
        setCoupon(value);
        setCode(value.code || '');
        setDiscount(value.discount || 20);
        setActive(value.code ? value.active : true);
    };
    useEffect(() => {
        setBusy(true);
        setMessage('');
        SuperAdminService.getPhotographerCoupon(photographerId).then(populate)
            .catch(() => setMessage('לא ניתן לטעון את פרטי הקופון')).finally(() => setBusy(false));
    }, [photographerId]);
    const save = async (event: React.FormEvent) => {
        event.preventDefault();
        setBusy(true);
        setMessage('');
        try {
            populate(await SuperAdminService.savePhotographerCoupon(photographerId, { code, discount, active }));
            setMessage('הקופון נשמר בהצלחה');
        } catch (error) {
            setMessage(error instanceof Error ? error.message : 'שמירת הקופון נכשלה');
        } finally { setBusy(false); }
    };
    return <form onSubmit={save} className="bg-white rounded-3xl shadow-xl p-6 border border-blue-100 mb-6 space-y-4" dir="rtl">
        <div className="flex items-center justify-between flex-wrap gap-3">
            <h3 className="text-lg font-bold text-slate-900">קופון ללקוחות</h3>
            {coupon?.code && <span className="text-sm bg-slate-100 rounded-lg px-3 py-2">{coupon.redemptions} אירועים דרך הקופון</span>}
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
            <label className="text-sm font-medium">קוד קבוע<input required pattern="[A-Z0-9_-]{3,64}" maxLength={64} dir="ltr" value={code} readOnly={!!coupon?.code} onChange={e => setCode(e.target.value.toUpperCase())} className="block w-full mt-1 border rounded-lg px-3 py-2" /></label>
            <label className="text-sm font-medium">אחוז הנחה<input required type="number" min={1} max={100} value={discount} onChange={e => setDiscount(Number(e.target.value))} className="block w-full mt-1 border rounded-lg px-3 py-2" /></label>
            <label className="flex items-center gap-2 self-end py-2 text-sm font-medium"><input type="checkbox" checked={active} onChange={e => setActive(e.target.checked)} /> קופון פעיל</label>
        </div>
        <button disabled={busy || !coupon} className="bg-cyan-600 text-white rounded-xl px-5 py-2 font-bold disabled:opacity-50">{busy ? 'טוען...' : coupon?.code ? 'שמור שינויים' : 'צור קופון'}</button>
        {message && <p role="status" className="text-sm text-slate-600">{message}</p>}
    </form>;
}
