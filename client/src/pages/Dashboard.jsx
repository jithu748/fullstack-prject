import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { User, CreditCard, Clock, Activity, AlertCircle, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

const Dashboard = () => {
    const { user, refreshProfile } = useAuth();
    const [history, setHistory] = useState([]);
    const [plans, setPlans] = useState([]);
    const [loadingUpgrade, setLoadingUpgrade] = useState(false);
    const [upgradeMessage, setUpgradeMessage] = useState(null);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const historyRes = await api.get('/users/history');
                setHistory(historyRes.data);

                const planRes = await api.get('/plans');
                const sortedPlans = planRes.data.sort((a, b) => a.price - b.price);
                setPlans(sortedPlans);
            } catch (error) {
                console.error("Failed to fetch dashboard data", error);
            }
        };
        fetchDashboardData();
    }, []);

    const handleUpgrade = async (planName) => {
        setLoadingUpgrade(true);
        setUpgradeMessage(null);
        try {
            const { data } = await api.post('/users/subscribe', { planName });
            setUpgradeMessage({ type: 'success', text: data.message });
            await refreshProfile();

            const historyRes = await api.get('/users/history');
            setHistory(historyRes.data);
        } catch (error) {
            setUpgradeMessage({
                type: 'error',
                text: error.response?.data?.message || 'Upgrade simulation failed'
            });
        } finally {
            setLoadingUpgrade(false);
        }
    };

    const isExpired = user?.subscriptionExpiryDate ? new Date(user.subscriptionExpiryDate) < new Date() : false;
    const isFree = user?.subscriptionTier === 'Free';
    const currentPlanDetails = plans.find(p => p.name === user?.subscriptionTier);

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <header className="mb-8 border-b border-slate-800 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl lg:text-4xl font-bold tracking-tight mb-2 text-white">Overview</h1>
                    <p className="text-slate-400 text-sm md:text-base">Welcome back, {user?.name}. Here's what's happening with your account.</p>
                </div>
                <div className="flex items-center gap-3 bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
                    <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-slate-300">
                        <User size={20} />
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-200 leading-none">{user?.name}</p>
                        <p className="text-xs text-slate-400 mt-1">{user?.email}</p>
                    </div>
                </div>
            </header>

            {upgradeMessage && (
                <div className={`p-4 rounded-xl flex items-center gap-3 shadow-lg ${upgradeMessage.type === 'success' ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400' : 'bg-red-500/10 border border-red-500/30 text-red-400'}`}>
                    <AlertCircle size={20} className="flex-shrink-0" />
                    <span className="font-medium text-sm">{upgradeMessage.text}</span>
                </div>
            )}

            <div className="grid lg:grid-cols-3 gap-6">
                {/* Active Subscription Card */}
                <div className="glass-card p-6 col-span-1 lg:col-span-1 flex flex-col relative overflow-hidden group">
                    <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-brand-500/10 rounded-full blur-2xl group-hover:bg-brand-500/20 transition-all duration-500"></div>
                    <h3 className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-4 flex items-center gap-2">
                        <ShieldCheck size={16} className="text-brand-500" />
                        Current Plan
                    </h3>

                    <div className="flex-1">
                        <div className="flex items-end gap-3 mb-2">
                            <span className="text-4xl font-bold text-white tracking-tight">{user?.subscriptionTier}</span>
                        </div>
                        <p className="text-slate-400 text-sm mb-6">
                            {currentPlanDetails?.price === 0 ? 'Forever Free' : `₹${currentPlanDetails?.price} / month`}
                        </p>

                        <div className="space-y-3">
                            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-md bg-slate-800 flex items-center justify-center">
                                        <Clock size={16} className={(isExpired && !isFree) ? 'text-red-400' : 'text-slate-400'} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 font-medium">Auto Renews</p>
                                        <p className={`text-sm font-semibold ${(isExpired && !isFree) ? 'text-red-400' : 'text-slate-200'}`}>
                                            {isFree || !user?.subscriptionExpiryDate ? 'Free Forever' : new Date(user.subscriptionExpiryDate).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>
                                {(isExpired && !isFree) && <span className="text-xs font-bold text-red-400 bg-red-400/10 px-2 py-1 rounded">EXPIRED</span>}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Simulated Upgrades Panel */}
                <div className="glass-card p-6 lg:col-span-2">
                    <div className="flex items-center justify-between mb-6 border-b border-slate-800/50 pb-4">
                        <h3 className="font-bold text-lg text-slate-100 flex items-center gap-2">
                            <Zap size={20} className="text-brand-400" /> Available Upgrades
                        </h3>
                        <span className="text-xs font-medium text-slate-400 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">Sandbox Simulation</span>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                        {plans.filter(p => p.name !== user?.subscriptionTier && p.name !== 'Free').map(plan => (
                            <div key={plan._id} className="group relative border border-slate-800 bg-slate-900/50 hover:bg-slate-800/50 rounded-xl p-5 flex flex-col justify-between transition-all duration-300">
                                <div>
                                    <div className="flex justify-between items-start mb-2">
                                        <h4 className="font-bold text-xl text-slate-200 group-hover:text-brand-400 transition-colors">{plan.name}</h4>
                                    </div>
                                    <div className="flex items-baseline gap-1 mb-4">
                                        <span className="text-2xl font-bold text-white">₹{plan.price}</span>
                                        <span className="text-sm text-slate-500 font-medium">/mo</span>
                                    </div>

                                    <ul className="text-sm text-slate-400 space-y-2 mb-6">
                                        {plan.features.slice(0, 3).map((f, i) => (
                                            <li key={i} className="flex items-start gap-2">
                                                <span className="text-brand-500 mt-1 flex-shrink-0 text-[10px]">●</span>
                                                {f}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <button
                                    onClick={() => handleUpgrade(plan.name)}
                                    disabled={loadingUpgrade}
                                    className="w-full btn-secondary flex items-center justify-center gap-2 group-hover:border-brand-500/50 group-hover:text-white transition-all duration-300"
                                >
                                    <CreditCard size={16} /> Pay ₹{plan.price}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Transaction History Table */}
            <div className="glass-card border-slate-800 overflow-hidden">
                <div className="p-6 border-b border-slate-800 flex items-center justify-between">
                    <h3 className="font-bold text-lg text-slate-100 flex items-center gap-2">
                        <Activity size={20} className="text-slate-400" /> Billing History
                    </h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-slate-300">
                        <thead className="text-xs uppercase bg-slate-950/50 text-slate-500 border-b border-slate-800">
                            <tr>
                                <th className="px-6 py-4 font-semibold">Date</th>
                                <th className="px-6 py-4 font-semibold">Transaction ID</th>
                                <th className="px-6 py-4 font-semibold">Description</th>
                                <th className="px-6 py-4 font-semibold">Amount</th>
                                <th className="px-6 py-4 font-semibold text-right">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/50">
                            {history.length > 0 ? history.map((txn) => (
                                <tr key={txn._id} className="hover:bg-slate-800/20 transition-colors group">
                                    <td className="px-6 py-4 whitespace-nowrap text-slate-400">{new Date(txn.paymentDate).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</td>
                                    <td className="px-6 py-4 font-mono text-xs text-slate-500 group-hover:text-slate-300 transition-colors">{txn.transactionId}</td>
                                    <td className="px-6 py-4 font-medium text-slate-200">Upgrade to {txn.planId?.name || 'Unknown'}</td>
                                    <td className="px-6 py-4">₹{txn.amount}</td>
                                    <td className="px-6 py-4 text-right">
                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/20">
                                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                                            {txn.paymentStatus}
                                        </span>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center text-slate-500 bg-slate-900/50">
                                        <div className="flex flex-col items-center justify-center gap-2">
                                            <CreditCard size={32} className="opacity-20 mb-2" />
                                            <p>No billing history available.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
