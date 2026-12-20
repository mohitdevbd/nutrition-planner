import React, { useState } from 'react';
import { Screen, UserData } from '../types';

interface SignupScreenProps {
    onNavigateToStageSelection: () => void;
    onBack: () => void;
    onNavigateToLogin: () => void;
    setUserData: React.Dispatch<React.SetStateAction<UserData>>;
}

const SignupScreen: React.FC<SignupScreenProps> = ({ onNavigateToStageSelection, onBack, onNavigateToLogin, setUserData }) => {
    const [name, setName] = useState('');

    const handleSignup = () => {
        setUserData(prev => ({ ...prev, name }));
        onNavigateToStageSelection();
    };

    return (
        <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto bg-background-dark">
            <header className="sticky top-0 z-10 flex w-full items-center justify-between px-4 py-4 bg-background-dark/80 backdrop-blur-md">
                <button onClick={onBack} className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/10 transition-colors">
                    <span className="material-symbols-outlined text-2xl text-white">arrow_back</span>
                </button>
                <div className="h-10 w-10"></div>
            </header>

            <main className="flex-1 flex flex-col px-6 pb-8 pt-4">
                <div className="text-center mb-8">
                    <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">একাউন্ট তৈরি করুন</h1>
                    <p className="mt-2 text-text-secondary">আপনার যাত্রা শুরু করতে তথ্য দিন</p>
                </div>

                <form className="flex flex-col gap-5" onSubmit={(e) => { e.preventDefault(); handleSignup(); }}>
                    <div>
                        <label className="block text-sm font-medium text-text-secondary mb-2" htmlFor="name">
                            আপনার নাম
                        </label>
                        <input
                            id="name"
                            type="text"
                            placeholder="আপনার পুরো নাম লিখুন"
                            className="form-input w-full rounded-xl bg-surface-dark border-border-dark text-white placeholder:text-text-secondary/50 focus:border-primary focus:ring-primary transition-colors"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-text-secondary mb-2" htmlFor="email">
                            ইমেইল অথবা ফোন নম্বর
                        </label>
                        <input
                            id="email"
                            type="email"
                            placeholder="sample@example.invalid"
                            className="form-input w-full rounded-xl bg-surface-dark border-border-dark text-white placeholder:text-text-secondary/50 focus:border-primary focus:ring-primary transition-colors"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-text-secondary mb-2" htmlFor="password">
                            পাসওয়ার্ড
                        </label>
                        <input
                            id="password"
                            type="password"
                            placeholder="••••••••"
                            className="form-input w-full rounded-xl bg-surface-dark border-border-dark text-white placeholder:text-text-secondary/50 focus:border-primary focus:ring-primary transition-colors"
                            required
                        />
                    </div>
                    
                    <button type="submit" className="w-full bg-primary hover:bg-primary/90 active:scale-[0.98] transition-all rounded-xl py-4 flex items-center justify-center group mt-4">
                        <span className="text-background-dark text-lg font-bold">একাউন্ট তৈরি করুন</span>
                    </button>
                </form>

                <div className="mt-auto text-center pt-8">
                    <p className="text-sm text-text-secondary">
                        ইতিমধ্যে একাউন্ট আছে? <button onClick={onNavigateToLogin} className="font-semibold text-primary hover:underline bg-transparent border-none p-0">লগ ইন করুন</button>
                    </p>
                </div>
            </main>
        </div>
    );
};

export default SignupScreen;