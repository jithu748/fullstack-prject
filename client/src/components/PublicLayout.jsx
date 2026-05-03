import { Outlet, Link } from 'react-router-dom';

const PublicLayout = () => {
    return (
        <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-brand-500 flex flex-col">
            <nav className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center shadow-lg shadow-brand-500/20 group-hover:shadow-brand-500/40 transition-shadow">
                            <span className="font-bold text-white">M</span>
                        </div>
                        <span className="font-bold text-xl tracking-tight text-white hidden sm:block">MembershipEngine</span>
                    </Link>
                    <div className="flex items-center gap-4">
                        <Link to="/login" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Sign In</Link>
                        <Link
                            to="/register"
                            className="bg-brand-500 hover:bg-brand-600 text-white font-medium text-sm py-2 px-4 rounded-lg transition-all duration-200 shadow-lg shadow-brand-500/20 hover:shadow-brand-500/40"
                        >
                            Get Started
                        </Link>
                    </div>
                </div>
            </nav>
            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
                <Outlet />
            </main>
        </div>
    );
};

export default PublicLayout;
