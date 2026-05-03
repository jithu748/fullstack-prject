import { useState, useEffect } from 'react';
import api from '../services/api';
import { Users, Activity, DollarSign, TrendingUp, AlertTriangle } from 'lucide-react';

const AdminOverview = () => {
    const [stats, setStats] = useState(null);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAdminData = async () => {
            try {
                const [statsRes, usersRes] = await Promise.all([
                    api.get('/admin/analytics'),
                    api.get('/admin/users')
                ]);
                setStats(statsRes.data);
                setUsers(usersRes.data);
            } catch (error) {
                console.error("Admin data fetch failed", error);
            } finally {
                setLoading(false);
            }
        };
        fetchAdminData();
    }, []);

    const getTierBadgeClass = (tier) => {
        switch (tier?.toLowerCase()) {
            case 'silver': return 'badge-silver';
            case 'gold': return 'badge-gold';
            case 'platinum': return 'badge-platinum';
            default: return 'badge-free';
        }
    };

    if (loading) {
        return <div className="flex justify-center mt-32"><div className="w-10 h-10 border-4 border-brand-500 border-t-transparent rounded-full animate-spin shadow-lg shadow-brand-500/20"></div></div>;
    }

    if (!stats) return null;

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl lg:text-4xl font-bold tracking-tight mb-2 text-white">Platform Administration</h1>
                    <p className="text-slate-400 text-sm md:text-base">Bird's eye view of revenue, acquisition, and system health.</p>
                </div>
                <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-4 py-2.5 rounded-xl font-medium flex items-center gap-2.5 shadow-lg shadow-emerald-500/10">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
                    <span className="text-sm uppercase tracking-wider font-bold">System Live</span>
                </div>
            </header>

            {/* Metric Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="glass-card glass-card-hover p-6 relative overflow-hidden group">
                    <div className="absolute -right-6 -top-6 w-24 h-24 bg-blue-500/10 rounded-full blur-xl group-hover:bg-blue-500/20 transition-all"></div>
                    <div className="flex items-center justify-between mb-4 relative z-10">
                        <span className="font-semibold text-sm text-slate-400 uppercase tracking-wider">Total Users</span>
                        <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                            <Users size={20} className="text-blue-500" />
                        </div>
                    </div>
                    <span className="text-4xl font-bold text-white relative z-10 tracking-tight">{stats.totalUsers}</span>
                </div>

                <div className="glass-card glass-card-hover p-6 relative overflow-hidden group">
                    <div className="absolute -right-6 -top-6 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl group-hover:bg-emerald-500/20 transition-all"></div>
                    <div className="flex items-center justify-between mb-4 relative z-10">
                        <span className="font-semibold text-sm text-slate-400 uppercase tracking-wider">Active Subs</span>
                        <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                            <TrendingUp size={20} className="text-emerald-500" />
                        </div>
                    </div>
                    <span className="text-4xl font-bold text-white relative z-10 tracking-tight">{stats.activeUsers}</span>
                </div>

                <div className="glass-card glass-card-hover p-6 relative overflow-hidden group">
                    <div className="absolute -right-6 -top-6 w-24 h-24 bg-red-500/10 rounded-full blur-xl group-hover:bg-red-500/20 transition-all"></div>
                    <div className="flex items-center justify-between mb-4 relative z-10">
                        <span className="font-semibold text-sm text-slate-400 uppercase tracking-wider">Expired</span>
                        <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center">
                            <AlertTriangle size={20} className="text-red-500" />
                        </div>
                    </div>
                    <span className="text-4xl font-bold text-white relative z-10 tracking-tight">{stats.expiredUsers}</span>
                </div>

                <div className="glass-card glass-card-hover p-6 relative overflow-hidden group !border-amber-500/30">
                    <div className="absolute -right-6 -top-6 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl group-hover:bg-amber-500/20 transition-all"></div>
                    <div className="flex items-center justify-between mb-4 relative z-10">
                        <span className="font-semibold text-sm text-amber-500/80 uppercase tracking-wider">Sim Revenue</span>
                        <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
                            <DollarSign size={20} className="text-amber-500" />
                        </div>
                    </div>
                    <span className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-amber-400 to-amber-600 relative z-10 tracking-tight">
                        ₹{stats.totalRevenue.toLocaleString()}
                    </span>
                </div>
            </div>

            {/* Tier Distribution & User List */}
            <div className="grid xl:grid-cols-3 gap-8 pt-6">
                <div className="xl:col-span-1 space-y-6">
                    <div className="glass-card p-6">
                        <h3 className="font-bold text-lg text-slate-100 flex items-center gap-2 mb-6">
                            <Activity size={18} className="text-brand-400" /> Tier Distribution
                        </h3>
                        <div className="space-y-3">
                            {stats.tierDistribution.length === 0 && <p className="text-slate-500 text-sm italic">No data available.</p>}
                            {stats.tierDistribution.map((tier) => (
                                <div key={tier._id} className="bg-slate-900/50 p-4 rounded-xl flex items-center justify-between border border-slate-800/80 hover:border-slate-700 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <span className={`w-2.5 h-2.5 rounded-full ${tier._id === 'Gold' ? 'bg-amber-500' : tier._id === 'Platinum' ? 'bg-purple-500' : tier._id === 'Silver' ? 'bg-blue-500' : 'bg-slate-500'}`}></span>
                                        <span className="font-semibold text-slate-200">{tier._id}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-xl font-bold text-white">{tier.count}</span>
                                        <span className="text-xs text-slate-500 uppercase">Users</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="xl:col-span-2 glass-card overflow-hidden flex flex-col">
                    <div className="p-6 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
                        <h3 className="font-bold text-lg text-slate-100 flex items-center gap-2">
                            <Users size={18} className="text-slate-400" /> User Directory
                        </h3>
                        <span className="text-xs font-bold text-brand-400 uppercase tracking-wider bg-brand-500/10 px-3 py-1.5 rounded-full border border-brand-500/20">{users.length} Total</span>
                    </div>
                    <div className="overflow-x-auto flex-1">
                        <table className="w-full text-left text-sm text-slate-300">
                            <thead className="text-[10px] uppercase bg-slate-950/80 text-slate-500 border-b border-slate-800 tracking-wider">
                                <tr>
                                    <th className="px-6 py-4 font-semibold">User Ident</th>
                                    <th className="px-6 py-4 font-semibold">Permission</th>
                                    <th className="px-6 py-4 font-semibold">Active Tier</th>
                                    <th className="px-6 py-4 font-semibold text-right">Joined</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/50">
                                {users.map((user) => (
                                    <tr key={user._id} className="hover:bg-slate-800/30 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="font-semibold text-slate-200">{user.name}</div>
                                            <div className="text-xs text-slate-500 mt-0.5">{user.email}</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md ${user.role === 'admin' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' : 'bg-slate-800 text-slate-400'}`}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`badge ${getTierBadgeClass(user.subscriptionTier)}`}>
                                                {user.subscriptionTier}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right text-slate-400 font-mono text-xs">
                                            {new Date(user.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminOverview;
