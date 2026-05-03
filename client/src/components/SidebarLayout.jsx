import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, LogOut, Activity, Menu, X, ChevronDown, User, ShieldCheck } from 'lucide-react';

const SidebarLayout = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const getTierBadgeClass = (tier) => {
        switch (tier?.toLowerCase()) {
            case 'silver': return 'badge-silver';
            case 'gold': return 'badge-gold';
            case 'platinum': return 'badge-platinum';
            default: return 'badge-free';
        }
    };

    return (
        <div className="flex h-screen bg-slate-950 text-slate-200 font-sans selection:bg-brand-500 overflow-hidden relative">
            {/* Soft Ambient Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] rounded-full bg-brand-900/10 blur-[120px]"></div>
                <div className="absolute bottom-[-10%] right-[-5%] w-[30%] h-[30%] rounded-full bg-purple-900/10 blur-[100px]"></div>
            </div>

            {/* Collapsible Sidebar */}
            <aside className={`relative z-20 flex-shrink-0 bg-slate-900/40 backdrop-blur-2xl border-r border-slate-800/80 transition-all duration-300 ease-in-out hidden sm:flex flex-col ${isSidebarOpen ? 'w-64' : 'w-20'}`}>
                <div className="h-16 flex items-center justify-between px-4 border-b border-slate-800/60">
                    <div className="flex items-center cursor-pointer overflow-hidden whitespace-nowrap" onClick={() => navigate('/')}>
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center shadow-lg shadow-brand-500/20 flex-shrink-0">
                            <span className="font-bold text-white text-sm">M</span>
                        </div>
                        <span className={`font-bold text-lg tracking-tight text-white ml-3 transition-opacity duration-300 delay-100 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 w-0'}`}>Engine</span>
                    </div>
                </div>

                <nav className="p-3 flex-1 space-y-1 mt-4 overflow-y-auto custom-scrollbar">
                    {isSidebarOpen && <div className="px-3 mb-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider transition-opacity duration-300">Workspace</div>}

                    <NavLink
                        to="/dashboard"
                        title="Dashboard"
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${isActive ? 'bg-brand-500/10 text-brand-400 font-medium' : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'}`
                        }
                    >
                        <LayoutDashboard size={20} className="flex-shrink-0" />
                        <span className={`transition-opacity duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 hidden'}`}>Dashboard</span>
                    </NavLink>

                    {user?.role === 'admin' && (
                        <>
                            {isSidebarOpen && <div className="px-3 mt-8 mb-3 text-[10px] font-bold text-slate-500 uppercase tracking-wider transition-opacity duration-300">Administration</div>}
                            <NavLink
                                to="/admin"
                                title="Platform Analytics"
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${isActive ? 'bg-purple-500/10 text-purple-400 font-medium' : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'}`
                                }
                            >
                                <Activity size={20} className="flex-shrink-0" />
                                <span className={`transition-opacity duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 hidden'}`}>Analytics</span>
                            </NavLink>
                        </>
                    )}
                </nav>

                <div className="p-3 border-t border-slate-800/60 flex justify-end">
                    <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors">
                        {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0 relative z-10">
                {/* Advanced Top Navbar */}
                <header className="h-16 border-b border-slate-800/60 bg-slate-900/30 backdrop-blur-2xl flex items-center justify-between px-4 sm:px-8 sticky top-0 z-30">
                    <div className="flex items-center gap-4">
                        {/* Mobile menu toggle goes here if needed, omitting for brevity assuming simple structure */}
                        <div className="flex items-center gap-2">
                            <div className="h-4 w-1 bg-brand-500 rounded-full hidden sm:block delay-100 transition-all"></div>
                            <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider hidden sm:block">
                                Console
                            </h2>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800/80 mr-2">
                            <ShieldCheck size={14} className="text-slate-400" />
                            <span className="text-xs font-medium text-slate-400">Status: <span className="text-emerald-400 font-bold">Secure</span></span>
                        </div>

                        {/* Profile Dropdown */}
                        <div className="relative">
                            <button
                                onClick={() => setIsProfileOpen(!isProfileOpen)}
                                className="flex items-center gap-2.5 hover:bg-slate-800/50 p-1.5 pr-2.5 rounded-full border border-transparent hover:border-slate-700 transition-all focus:outline-none"
                            >
                                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-slate-700 to-slate-600 flex items-center justify-center border border-slate-500 shadow-inner">
                                    <span className="text-sm font-bold text-white uppercase">{user?.name.charAt(0)}</span>
                                </div>
                                <div className="hidden sm:block text-left">
                                    <p className="text-sm font-medium text-slate-200 leading-none">{user?.name}</p>
                                    <p className="text-[10px] text-slate-500 mt-0.5 uppercase tracking-wider font-semibold">{user?.role}</p>
                                </div>
                                <ChevronDown size={14} className={`text-slate-500 hidden sm:block transition-transform duration-200 ${isProfileOpen ? 'rotate-180' : ''}`} />
                            </button>

                            {isProfileOpen && (
                                <>
                                    <div className="fixed inset-0 z-40" onClick={() => setIsProfileOpen(false)}></div>
                                    <div className="absolute right-0 mt-2 w-64 bg-slate-900/95 backdrop-blur-xl border border-slate-700 rounded-2xl shadow-2xl py-2 z-50 animate-in fade-in zoom-in-95 duration-200">
                                        <div className="px-5 py-4 border-b border-slate-800/80 mb-2">
                                            <p className="text-sm font-medium text-white truncate mb-1">{user?.name}</p>
                                            <p className="text-xs text-slate-400 truncate mb-3">{user?.email}</p>
                                            <span className={`badge ${getTierBadgeClass(user?.subscriptionTier)}`}>
                                                {user?.subscriptionTier} Tier
                                            </span>
                                        </div>
                                        <button className="w-full text-left px-5 py-2.5 text-sm text-slate-300 hover:bg-slate-800 hover:text-white flex items-center gap-3 transition-colors">
                                            <User size={16} /> Profile Settings
                                        </button>
                                        <button
                                            onClick={handleLogout}
                                            className="w-full text-left px-5 py-2.5 text-sm text-red-400 hover:bg-red-500/10 flex items-center gap-3 transition-colors"
                                        >
                                            <LogOut size={16} /> Sign Out
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto p-4 sm:p-8 md:p-10 custom-scrollbar">
                    <div className="max-w-7xl mx-auto">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default SidebarLayout;
