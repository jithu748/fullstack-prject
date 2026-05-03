import { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Check, Zap, Shield } from 'lucide-react';

const Pricing = () => {
    const [plans, setPlans] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchPlans = async () => {
            try {
                const { data } = await api.get('/plans');
                // Sort by price
                setPlans(data.sort((a, b) => a.price - b.price));
            } catch (error) {
                console.error("Failed fetching plans", error);
            } finally {
                setLoading(false);
            }
        };
        fetchPlans();
    }, []);

    const handleSelectPlan = (planName) => {
        if (!user) {
            navigate('/register');
        } else {
            navigate('/dashboard');
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[60vh]">
                <div className="w-12 h-12 border-4 border-brand-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="py-20 relative animate-in fade-in zoom-in-95 duration-700">
            {/* Ambient Backgrounds */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-brand-500/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>

            <div className="text-center max-w-3xl mx-auto mb-16">
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-white leading-tight">
                    Simple, transparent <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-600">pricing</span>
                </h1>
                <p className="text-lg md:text-xl text-slate-400">
                    No hidden fees. No surprise charges. Choose the perfect plan for your needs and unlock the full potential of Engine.
                </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto px-4">
                {plans.map((plan, index) => {
                    // Make 'Gold' the highlighted tier visually
                    const isPopular = plan.name === 'Gold';

                    return (
                        <div
                            key={plan._id}
                            className={`relative flex flex-col p-8 rounded-3xl transition-all duration-300 ${isPopular
                                    ? 'bg-gradient-to-b from-slate-900 to-slate-950 border-2 border-brand-500 shadow-2xl shadow-brand-500/20 transform md:-translate-y-4'
                                    : 'glass-card glass-card-hover border border-slate-800/80 bg-slate-900/40 mt-4 md:mt-0 lg:mt-4'
                                }`}
                        >
                            {isPopular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-500 text-white text-[10px] font-bold uppercase tracking-widest py-1 px-4 rounded-full shadow-lg shadow-brand-500/30 flex items-center gap-1">
                                    <Zap size={12} fill="currentColor" /> Most Popular
                                </div>
                            )}

                            <div className="mb-6">
                                <h3 className={`text-xl font-bold mb-2 ${isPopular ? 'text-brand-400' : 'text-slate-200'}`}>{plan.name}</h3>
                                <div className="flex items-baseline gap-1 text-white">
                                    <span className="text-4xl font-extrabold tracking-tight">₹{plan.price}</span>
                                    <span className="text-slate-400 font-medium">/mo</span>
                                </div>
                                <p className="text-sm text-slate-400 mt-2">
                                    {plan.name === 'Free' ? 'Perfect for individuals.' : 'Everything in previous tier, plus:'}
                                </p>
                            </div>

                            <ul className="space-y-4 mb-8 flex-1">
                                {plan.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-start gap-3 text-sm text-slate-300">
                                        <div className={`mt-0.5 rounded-full p-0.5 ${isPopular ? 'bg-brand-500/20 text-brand-400' : 'bg-slate-800 text-slate-400'}`}>
                                            <Check size={14} strokeWidth={3} />
                                        </div>
                                        <span className="leading-tight">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button
                                onClick={() => handleSelectPlan(plan.name)}
                                className={`w-full py-3.5 rounded-xl font-semibold transition-all duration-300 ${isPopular
                                        ? 'bg-brand-500 hover:bg-brand-600 text-white shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 hover:-translate-y-0.5'
                                        : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 hover:border-slate-600 hover:-translate-y-0.5 hover:shadow-lg'
                                    }`}
                            >
                                {user ? 'Change Plan in Dashboard' : 'Get Started'}
                            </button>
                        </div>
                    );
                })}
            </div>

            <div className="mt-24 text-center">
                <div className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-slate-900 border border-slate-800 text-sm text-slate-400">
                    <Shield size={16} className="text-emerald-500" /> Secure enterprise-grade infrastructure. Cancel anytime.
                </div>
            </div>
        </div>
    );
};

export default Pricing;
