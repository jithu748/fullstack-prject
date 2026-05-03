import { Link } from 'react-router-dom';
import { ArrowRight, Zap, ShieldCheck, BarChart3 } from 'lucide-react';
import Pricing from './Pricing';

const Home = () => {
    return (
        <div className="space-y-32 pb-20">
            {/* Hero Section */}
            <section className="text-center pt-20">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-500/10 text-brand-400 text-sm font-medium mb-8 border border-brand-500/20">
                    <Zap size={16} />
                    <span>v2.0 is now live</span>
                </div>

                <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
                    The Ultimate <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-brand-500">
                        Membership Engine
                    </span>
                </h1>

                <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10">
                    A fully integrated, scalable SaaS boilerplate featuring tiered logic, seamless role-based access, and dynamic subscription management.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link to="/register" className="btn-primary flex items-center gap-2 text-lg px-8 py-3">
                        Start Free Tier <ArrowRight size={20} />
                    </Link>
                    <a href="#pricing" className="btn-secondary text-lg px-8 py-3">
                        Compare Plans
                    </a>
                </div>
            </section>

            {/* Features Showcase */}
            <section className="grid md:grid-cols-3 gap-8">
                <div className="glass-card p-8">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center mb-6">
                        <ShieldCheck size={28} />
                    </div>
                    <h3 className="text-xl font-bold mb-3">Granular Access Control</h3>
                    <p className="text-slate-400">Middleware intercepts guarantee absolute security, ensuring users only access what their active tier allows.</p>
                </div>

                <div className="glass-card p-8">
                    <div className="w-12 h-12 rounded-xl bg-brand-500/20 text-brand-400 flex items-center justify-center mb-6">
                        <Zap size={28} />
                    </div>
                    <h3 className="text-xl font-bold mb-3">Agile Simulator Engine</h3>
                    <p className="text-slate-400">A robust lifecycle processor handles simulated upgrade transactions seamlessly updating UI and backend models instantaneously.</p>
                </div>

                <div className="glass-card p-8">
                    <div className="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center mb-6">
                        <BarChart3 size={28} />
                    </div>
                    <h3 className="text-xl font-bold mb-3">Admin Insights</h3>
                    <p className="text-slate-400">Specialized analytical views aggregate MRR, track expiry pipelines, and map out tier distributions in real time.</p>
                </div>
            </section>

            {/* Pricing Integration Hook */}
            <section id="pricing">
                <Pricing />
            </section>
        </div>
    );
};

export default Home;
