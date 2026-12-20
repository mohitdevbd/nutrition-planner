import React, { useState } from 'react';
import { UserData } from '../types';

interface StageSelectionScreenProps {
    onNavigate: (selectedMonth: number) => void;
    onBack: () => void;
    setUserData: React.Dispatch<React.SetStateAction<UserData>>;
}

const DueDateCalculatorModal: React.FC<{
    onClose: () => void;
    onSave: (date: string, month: number) => void;
}> = ({ onClose, onSave }) => {
    const [lmpDate, setLmpDate] = useState('');
    const [calculatedDueDate, setCalculatedDueDate] = useState<string | null>(null);
    const [calculatedMonth, setCalculatedMonth] = useState<number | null>(null);

    const handleLmpChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedDate = e.target.value;
        setLmpDate(selectedDate);

        if (selectedDate) {
            const lmp = new Date(selectedDate);
            const dueDate = new Date(lmp);
            dueDate.setDate(lmp.getDate() + 280); // Naegele's rule

            const formattedDueDate = new Intl.DateTimeFormat('bn-BD', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
            }).format(dueDate);
            setCalculatedDueDate(formattedDueDate);
            
            // Calculate current pregnancy month
            const today = new Date();
            const timeDiff = today.getTime() - lmp.getTime();
            const daysPregnant = timeDiff / (1000 * 3600 * 24);
            const currentMonth = Math.ceil(daysPregnant / 30.44); // Average days in a month
            setCalculatedMonth(Math.max(1, Math.min(9, currentMonth)));

        } else {
            setCalculatedDueDate(null);
            setCalculatedMonth(null);
        }
    };
    
    const handleSave = () => {
        if(calculatedDueDate && calculatedMonth) {
            onSave(calculatedDueDate, calculatedMonth);
        }
    }

    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in">
            <div className="bg-surface-dark rounded-2xl p-6 w-full max-w-sm border border-border-dark shadow-xl">
                <h3 className="text-lg font-bold text-white mb-2">প্রসবের তারিখ গণনা করুন</h3>
                <p className="text-text-secondary text-sm mb-4">আপনার শেষ মাসিকের প্রথম দিনের তারিখ নির্বাচন করুন।</p>
                <input 
                    type="date"
                    value={lmpDate}
                    onChange={handleLmpChange}
                    className="w-full bg-surface-highlight rounded-lg border-border-dark text-white p-3 text-center text-lg font-bold focus:ring-primary focus:border-primary"
                />

                {calculatedDueDate && (
                    <div className="mt-4 text-center bg-surface-highlight p-3 rounded-lg">
                        <p className="text-sm text-text-secondary">আপনার প্রসবের সম্ভাব্য তারিখ:</p>
                        <p className="text-xl font-bold text-primary">{calculatedDueDate}</p>
                    </div>
                )}

                <div className="flex gap-4 mt-6">
                    <button onClick={onClose} className="flex-1 py-3 rounded-xl bg-surface-highlight text-white font-bold transition-transform active:scale-95">বন্ধ করুন</button>
                    <button onClick={handleSave} disabled={!calculatedDueDate} className="flex-1 py-3 rounded-xl bg-primary text-black font-bold transition-transform active:scale-95 disabled:bg-primary/50 disabled:cursor-not-allowed">সেভ করুন</button>
                </div>
            </div>
        </div>
    );
};


const months = [
    { num: '১ম', image: 'https://example.invalid/sample' },
    { num: '২য়', image: 'https://example.invalid/sample' },
    { num: '৩য়', image: 'https://example.invalid/sample' },
    { num: '৪র্থ', image: 'https://example.invalid/sample' },
    { num: '৫ম', image: 'https://example.invalid/sample' },
    { num: '৬ষ্ঠ', image: 'https://example.invalid/sample' },
    { num: '৭ম', image: 'https://example.invalid/sample' },
    { num: '৮ম', image: 'https://example.invalid/sample' },
    { num: '৯ম', image: 'https://example.invalid/sample' },
];

const StageSelectionScreen: React.FC<StageSelectionScreenProps> = ({ onNavigate, onBack, setUserData }) => {
    const [selectedMonth, setSelectedMonth] = useState(3);
    const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);

    const handleSaveDate = (date: string, month: number) => {
        setUserData(prev => ({...prev, dueDate: date, pregnancyMonth: month}));
        setSelectedMonth(month);
        setIsCalculatorOpen(false);
    };

    return (
        <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto bg-background-dark">
            <header className="sticky top-0 z-10 flex w-full items-center justify-between px-4 py-4 bg-background-dark/80 backdrop-blur-md">
                <button onClick={onBack} className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/10 transition-colors">
                    <span className="material-symbols-outlined text-2xl text-white">arrow_back</span>
                </button>
                <div className="flex flex-col items-center">
                    <h2 className="text-lg font-bold text-white">আপনার তথ্য</h2>
                    <p className="text-xs text-text-secondary font-medium">ধাপ ২/৩</p>
                </div>
                <div className="h-10 w-10"></div>
            </header>

            <main className="flex-1 flex flex-col px-5 pb-24">
                <div className="mt-2 mb-8 text-center">
                    <h1 className="text-2xl sm:text-3xl font-bold leading-tight tracking-tight text-white">
                        আপনার পর্যায় নির্বাচন করুন
                    </h1>
                    <p className="mt-3 text-slate-300 text-sm max-w-sm mx-auto">
                        আপনার গর্ভাবস্থার সঠিক মাস নির্বাচন করা গুরুত্বপূর্ণ কারণ এর উপর ভিত্তি করে আমরা আপনার জন্য একটি উপযুক্ত ও ব্যক্তিগত পুষ্টি পরিকল্পনা তৈরি করব।
                    </p>
                </div>
                
                <div className="mb-8 w-full">
                    <div className="flex h-12 w-full items-center rounded-xl bg-surface-dark p-1">
                        <label className="group flex h-full flex-1 cursor-pointer items-center justify-center rounded-lg px-3 transition-all has-[:checked]:bg-primary has-[:checked]:text-black has-[:checked]:shadow-sm">
                            <input defaultChecked className="peer invisible w-0 h-0" name="stage_type" type="radio" value="month"/>
                            <span className="text-sm font-semibold text-slate-400 group-hover:text-slate-200 peer-checked:text-black">মাস (Month)</span>
                        </label>
                        <label className="group flex h-full flex-1 cursor-pointer items-center justify-center rounded-lg px-3 transition-all has-[:checked]:bg-primary has-[:checked]:text-black has-[:checked]:shadow-sm">
                            <input className="peer invisible w-0 h-0" name="stage_type" type="radio" value="trimester"/>
                            <span className="text-sm font-semibold text-slate-400 group-hover:text-slate-200 peer-checked:text-black">ট্রাইমেস্টার (Trimester)</span>
                        </label>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                    {months.map((month, index) => (
                        <label key={index} className="group relative aspect-[4/5] cursor-pointer overflow-hidden rounded-2xl transition-all active:scale-95">
                            <input 
                                className="peer sr-only" 
                                name="pregnancy_month" 
                                type="radio" 
                                value={index + 1} 
                                checked={selectedMonth === index + 1}
                                onChange={() => setSelectedMonth(index + 1)}
                            />
                            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" style={{backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.6) 100%), url("${month.image}")`}}></div>
                            <div className="absolute inset-0 bg-primary/20 opacity-0 transition-opacity peer-checked:opacity-100 ring-2 ring-primary ring-inset rounded-2xl"></div>
                            <div className="absolute right-2 top-2 opacity-0 transition-opacity peer-checked:opacity-100">
                                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-black">
                                    <span className="material-symbols-outlined text-sm font-bold">check</span>
                                </div>
                            </div>
                            <div className="absolute bottom-0 left-0 w-full p-3">
                                <span className="block text-2xl font-bold text-white leading-none mb-1">{month.num}</span>
                                <span className="block text-xs font-medium text-slate-200">মাস</span>
                            </div>
                        </label>
                    ))}
                </div>

                <div className="mt-8 flex flex-col items-center">
                    <button onClick={() => setIsCalculatorOpen(true)} className="group flex items-center gap-2 rounded-lg px-4 py-2 hover:bg-white/5 transition-colors">
                        <span className="material-symbols-outlined text-primary text-lg">calendar_month</span>
                        <span className="text-sm font-medium text-slate-300 group-hover:text-primary transition-colors underline decoration-slate-600 underline-offset-4">
                            আপনি যদি নিশ্চিত না হন তবে তারিখ গণনা করুন
                        </span>
                    </button>
                </div>
            </main>

            <footer className="fixed bottom-0 left-0 w-full bg-background-dark/80 backdrop-blur-md p-4 pt-2">
                <div className="mx-auto max-w-md">
                    <button onClick={() => onNavigate(selectedMonth)} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary py-4 font-bold text-black transition-transform active:scale-95 shadow-lg shadow-primary/20">
                        <span>পরবর্তী ধাপ</span>
                        <span className="material-symbols-outlined text-xl">arrow_forward</span>
                    </button>
                </div>
            </footer>
            {isCalculatorOpen && <DueDateCalculatorModal onClose={() => setIsCalculatorOpen(false)} onSave={handleSaveDate} />}
        </div>
    );
};

export default StageSelectionScreen;
