import React, { useEffect, useState } from 'react';
import { Edit, Loader2, TicketPercent } from 'lucide-react';
import SuperAdminService from '../../services/superAdminService';
import { GeneralCoupon } from '../../types';

export default function GeneralCouponsPanel() {
    const [coupons, setCoupons] = useState<GeneralCoupon[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [editingCode, setEditingCode] = useState<string | null>(null);
    const [code, setCode] = useState('');
    const [discount, setDiscount] = useState(20);
    const [active, setActive] = useState(true);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const loadCoupons = async () => {
        setLoading(true);
        setError('');
        try {
            setCoupons(await SuperAdminService.getGeneralCoupons());
        } catch (err) {
            setError(err instanceof Error ? err.message : 'טעינת הקופונים נכשלה');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { void loadCoupons(); }, []);

    const resetForm = () => {
        setEditingCode(null);
        setCode('');
        setDiscount(20);
        setActive(true);
    };

    const editCoupon = (coupon: GeneralCoupon) => {
        setEditingCode(coupon.code);
        setCode(coupon.code);
        setDiscount(coupon.discount);
        setActive(coupon.active);
        setMessage('');
        setError('');
    };

    const save = async (event: React.FormEvent) => {
        event.preventDefault();
        setSaving(true);
        setMessage('');
        setError('');
        try {
            const saved = editingCode
                ? await SuperAdminService.updateGeneralCoupon(editingCode, { discount, active })
                : await SuperAdminService.createGeneralCoupon({ code: code.trim(), discount, active });
            setCoupons(previous => [...previous.filter(item => item.code !== saved.code), saved]
                .sort((a, b) => a.code.localeCompare(b.code)));
            resetForm();
            setMessage('הקופון נשמר בהצלחה');
        } catch (err) {
            setError(err instanceof Error ? err.message : 'שמירת הקופון נכשלה');
        } finally {
            setSaving(false);
        }
    };

    return (
        <section className="space-y-6" dir="rtl">
            <form onSubmit={save} className="bg-white rounded-3xl border border-blue-100 shadow-sm p-6 space-y-4">
                <div className="flex items-center gap-3">
                    <div className="bg-cyan-50 rounded-xl p-3 text-cyan-700"><TicketPercent className="w-5 h-5" /></div>
                    <div>
                        <h2 className="text-lg font-bold text-slate-900">{editingCode ? 'עריכת קופון' : 'יצירת קופון כללי'}</h2>
                        <p className="text-sm text-slate-500">קופון הנחה לאירועים פרטיים, ללא שיוך לצלם.</p>
                    </div>
                </div>
                <div className="grid sm:grid-cols-3 gap-4">
                    <label className="text-sm font-medium text-slate-700">
                        קוד קופון
                        <input required minLength={3} maxLength={64} pattern={'[A-Z0-9_\\-]{3,64}'} dir="ltr" value={code}
                            readOnly={!!editingCode} disabled={saving} onChange={event => setCode(event.target.value.toUpperCase())}
                            placeholder="SUMMER20" className="block w-full mt-1 border border-slate-300 rounded-xl px-3 py-2 read-only:bg-slate-50" />
                    </label>
                    <label className="text-sm font-medium text-slate-700">
                        אחוז הנחה
                        <input type="number" required min={1} max={100} value={discount} disabled={saving}
                            onChange={event => setDiscount(Number(event.target.value))} className="block w-full mt-1 border border-slate-300 rounded-xl px-3 py-2" />
                    </label>
                    <label className="flex items-center gap-2 self-end py-2 text-sm font-medium text-slate-700">
                        <input type="checkbox" checked={active} disabled={saving} onChange={event => setActive(event.target.checked)} /> קופון פעיל
                    </label>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                    <button type="submit" disabled={saving || loading} className="inline-flex items-center justify-center gap-2 bg-cyan-600 text-white px-5 py-2.5 rounded-xl font-bold disabled:opacity-50">
                        {saving && <Loader2 className="w-4 h-4 motion-safe:animate-spin" aria-hidden="true" />}
                        {saving ? 'שומר...' : editingCode ? 'שמור שינויים' : 'צור קופון'}
                    </button>
                    {editingCode && <button type="button" disabled={saving} onClick={resetForm} className="px-4 py-2 border rounded-xl text-slate-600">ביטול</button>}
                    {message && <p role="status" className="text-green-700 text-sm">{message}</p>}
                </div>
                {error && <p role="alert" className="text-red-600 text-sm">{error}</p>}
            </form>
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                    <h2 className="font-bold text-slate-900">קופונים כלליים ({coupons.length})</h2>
                    <button type="button" disabled={loading || saving} onClick={loadCoupons} className="text-sm font-medium text-cyan-700 disabled:opacity-50">רענן</button>
                </div>
                {loading ? (
                    <div role="status" className="p-8 text-center text-slate-500"><Loader2 className="inline w-5 h-5 ml-2 motion-safe:animate-spin" aria-hidden="true" />טוען קופונים...</div>
                ) : coupons.length === 0 ? (
                    <p className="p-8 text-center text-slate-500">עדיין לא נוצרו קופונים כלליים.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-right text-sm whitespace-nowrap">
                            <thead className="bg-slate-50 text-slate-500">
                                <tr><th className="p-4">קוד</th><th className="p-4">הנחה</th><th className="p-4">סטטוס</th><th className="p-4">אירועים דרך הקופון</th><th className="p-4">פעולות</th></tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {coupons.map(coupon => (
                                    <tr key={coupon.code} className="text-slate-700">
                                        <td className="p-4"><code dir="ltr" className="font-bold text-cyan-800">{coupon.code}</code></td>
                                        <td className="p-4">{coupon.discount}%</td>
                                        <td className="p-4"><span className={`rounded-full px-3 py-1 text-xs font-semibold ${coupon.active ? 'bg-green-50 text-green-700' : 'bg-slate-100 text-slate-500'}`}>{coupon.active ? 'פעיל' : 'לא פעיל'}</span></td>
                                        <td className="p-4">{coupon.redemptions}</td>
                                        <td className="p-4"><button type="button" disabled={saving} onClick={() => editCoupon(coupon)} className="inline-flex items-center gap-2 text-cyan-700 font-medium"><Edit className="w-4 h-4" aria-hidden="true" />עריכה</button></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </section>
    );
}
