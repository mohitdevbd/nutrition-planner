import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { Screen, UserData } from '../types';
import BottomNav from './BottomNav';
import { getMealPlanForMonth, DailyPlan } from '../data/mealData';
import MealCard from './MealCard';

interface RoutineScreenProps {
    onNavigate: (screen: Screen) => void;
    userData: UserData;
    currentScreen: Screen;
}

const toBengaliNumber = (num: number) => num.toString().replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[parseInt(d)]);

const GoalEditModal: React.FC<{ currentGoal: number, onSave: (goal: number) => void, onCancel: () => void }> = ({ currentGoal, onSave, onCancel }) => {
    const [goal, setGoal] = useState(currentGoal);
    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in">
            <div className="bg-surface-dark rounded-2xl p-6 w-full max-w-sm border border-border-dark shadow-xl">
                <h3 className="text-lg font-bold text-white mb-2">পানির লক্ষ্য ঠিক করুন</h3>
                <p className="text-text-secondary text-sm mb-4">আপনার দৈনিক পানি পানের লক্ষ্য (গ্লাস সংখ্যা) নির্ধারণ করুন।</p>
                <input 
                    type="number"
                    value={goal}
                    onChange={(e) => setGoal(Math.max(1, Math.min(20, parseInt(e.target.value) || 1)))}
                    className="w-full bg-surface-highlight rounded-lg border-border-dark text-white p-3 text-center text-2xl font-bold focus:ring-primary focus:border-primary"
                />
                <div className="flex gap-4 mt-6">
                    <button onClick={onCancel} className="flex-1 py-3 rounded-xl bg-surface-highlight text-white font-bold transition-transform active:scale-95">বাতিল</button>
                    <button onClick={() => onSave(goal)} className="flex-1 py-3 rounded-xl bg-primary text-black font-bold transition-transform active:scale-95">সেভ করুন</button>
                </div>
            </div>
        </div>
    );
};

const RoutineScreen: React.FC<RoutineScreenProps> = ({ onNavigate, userData, currentScreen }) => {
    const today = useMemo(() => {
        const d = new Date();
        d.setHours(0, 0, 0, 0);
        return d;
    }, []);

    const [selectedDate, setSelectedDate] = useState(today);
    const [remindersOn, setRemindersOn] = useState(false);
    const scheduledTimeouts = useRef<number[]>([]);
    
    const mealPlan = useMemo(() => getMealPlanForMonth(userData.pregnancyMonth), [userData.pregnancyMonth]);
    
    const getWeekStartDate = (date: Date) => {
        const d = new Date(date);
        const day = d.getDay();
        const diff = d.getDate() - day;
        return new Date(d.setDate(diff));
    };

    const [currentWeekStart, setCurrentWeekStart] = useState(getWeekStartDate(today));
    const [allMeals, setAllMeals] = useState<{ [key: string]: any[] }>({});

    const [hydrationGoal, setHydrationGoal] = useState(10);
    const [isGoalModalOpen, setIsGoalModalOpen] = useState(false);
    const [hydrationHistory, setHydrationHistory] = useState<{ [key: string]: number }>({});

    useEffect(() => {
        try {
            const savedGoal = localStorage.getItem('portfolio-sample:'+'hydrationGoal');
            if (savedGoal && !isNaN(parseInt(savedGoal, 10))) {
                setHydrationGoal(parseInt(savedGoal, 10));
            }
            const savedHistory = localStorage.getItem('portfolio-sample:'+'hydrationHistory');
            if (savedHistory) {
                setHydrationHistory(JSON.parse(savedHistory));
            }
        } catch (error) {
            console.error("Failed to load hydration data from localStorage", error);
        }
    }, []);

    const dateKey = selectedDate.toISOString().split('T')[0];
    const currentHydration = hydrationHistory[dateKey] || 0;

    const handleHydrationChange = (amount: number) => {
        const newHistory = { ...hydrationHistory, [dateKey]: amount };
        setHydrationHistory(newHistory);
        try {
            localStorage.setItem('portfolio-sample:'+'hydrationHistory', JSON.stringify(newHistory));
        } catch (error) {
            console.error("Failed to save hydration history to localStorage", error);
        }
    };

    const handleGoalChange = (newGoal: number) => {
        if (newGoal > 0 && newGoal <= 20) {
            setHydrationGoal(newGoal);
            try {
                localStorage.setItem('portfolio-sample:'+'hydrationGoal', newGoal.toString());
            } catch (error) {
                console.error("Failed to save hydration goal to localStorage", error);
            }
        }
        setIsGoalModalOpen(false);
    };

    const bengaliMonths = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
    const shortBengaliDays = ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি'];

    const generateMealsForDate = useCallback((date: Date, plan: DailyPlan) => {
        const dayIndex = date.getDay();
        const dayKey = shortBengaliDays[dayIndex];
        const dayPlan = plan[dayKey as keyof DailyPlan];
        return dayPlan ? JSON.parse(JSON.stringify(dayPlan)) : [];
    }, []);
    
    const meals = allMeals[dateKey] || [];

    useEffect(() => {
        if (!allMeals[dateKey]) {
            const newMeals = generateMealsForDate(selectedDate, mealPlan);
            setAllMeals(prev => ({ ...prev, [dateKey]: newMeals }));
        }
    }, [dateKey, allMeals, selectedDate, generateMealsForDate, mealPlan]);
    
    // Invalidate meal data if pregnancy month changes
    useEffect(() => {
        setAllMeals({});
    }, [userData.pregnancyMonth]);

    const toEnglishNumber = (bengaliNum: string): string => {
        const bengaliNumerals = '০১২৩৪৫৬৭৮৯';
        const englishNumerals = '0123456789';
        return bengaliNum.replace(/[০-৯]/g, d => englishNumerals[bengaliNumerals.indexOf(d)]);
    };

    const parseMealTime = (timeStr: string, ampm: string, date: Date): Date | null => {
        try {
            const englishTime = toEnglishNumber(timeStr);
            const timeParts = englishTime.split(':');

            let hours = parseInt(timeParts[0], 10);
            let minutes = timeParts.length > 1 ? parseInt(timeParts[1], 10) : 0;

            if (isNaN(hours) || isNaN(minutes)) {
                console.error("Invalid time format after parsing:", timeStr);
                return null;
            }

            if (ampm === 'AM' && hours === 12) {
                hours = 0;
            } 
            else if (ampm === 'PM' && hours >= 1 && hours <= 11) {
                hours += 12;
            }

            const mealDate = new Date(date);
            mealDate.setHours(hours, minutes, 0, 0);
            return mealDate;
        } catch (error) {
            console.error("Error parsing time:", timeStr, ampm, error);
            return null;
        }
    };
    
    useEffect(() => {
        scheduledTimeouts.current.forEach(clearTimeout);
        scheduledTimeouts.current = [];

        if (!remindersOn || typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
        
        const now = new Date();
        const isTodaySelected = selectedDate.toDateString() === now.toDateString();

        if (!isTodaySelected) return;

        meals.forEach((meal) => {
            if (!meal.isComplete) {
                const mealTime = parseMealTime(meal.time, meal.ampm, selectedDate);
                if (mealTime && mealTime > now) {
                    const timeoutDuration = mealTime.getTime() - now.getTime();
                    const timeoutId = setTimeout(() => {
                        new Notification(`এখন আপনার খাবারের সময়`, {
                            body: `আপনার "${meal.title}" খাওয়ার সময় হয়েছে।`,
                        });
                    }, timeoutDuration);
                    scheduledTimeouts.current.push(timeoutId);
                }
            }
        });

        return () => {
            scheduledTimeouts.current.forEach(clearTimeout);
        };
    }, [meals, remindersOn, selectedDate]);

    const handleToggleReminders = async () => {
        if (typeof Notification === 'undefined') {
             alert('দুঃখিত, আপনার ব্রাউজার নোটিফিকেশন সমর্থন করে না।');
             return;
        }
        if (Notification.permission === 'denied') {
            alert('অনুগ্রহ করে ব্রাউজার সেটিংসে নোটিফিকেশন চালু করুন।');
            return;
        }

        if (Notification.permission === 'default') {
            const permission = await Notification.requestPermission();
            if (permission === 'granted') {
                setRemindersOn(true);
            } else {
                alert('রিমাইন্ডার চালু করার জন্য নোটিফিকেশন অনুমতি প্রয়োজন।');
            }
        } else if (Notification.permission === 'granted') {
            setRemindersOn(prev => !prev);
        }
    };

    const toggleMealCompletion = (index: number) => {
        const newAllMeals = { ...allMeals };
        const dayMeals = [...newAllMeals[dateKey]];
        dayMeals[index].isComplete = !dayMeals[index].isComplete;
        newAllMeals[dateKey] = dayMeals;
        setAllMeals(newAllMeals);
    };

    const goalCalories = 2600;

    const consumed = useMemo(() => {
        return meals.reduce((acc, meal) => {
            if (meal && meal.isComplete) {
                acc.calories += meal.nutrition.calories;
                acc.protein += meal.nutrition.protein;
                acc.iron += meal.nutrition.iron;
            }
            return acc;
        }, { calories: 0, protein: 0, iron: 0 });
    }, [meals]);

    const progressPercent = Math.min(100, Math.round((consumed.calories / goalCalories) * 100));

    const handlePrevWeek = () => {
        setCurrentWeekStart(prev => {
            const newDate = new Date(prev);
            newDate.setDate(prev.getDate() - 7);
            return newDate;
        });
    };

    const handleNextWeek = () => {
        setCurrentWeekStart(prev => {
            const newDate = new Date(prev);
            newDate.setDate(prev.getDate() + 7);
            return newDate;
        });
    };
    
    const handleGoToToday = () => {
        setSelectedDate(today);
        setCurrentWeekStart(getWeekStartDate(today));
    }

    const weekDays = useMemo(() => {
        return Array.from({ length: 7 }).map((_, i) => {
            const date = new Date(currentWeekStart);
            date.setDate(currentWeekStart.getDate() + i);
            return date;
        });
    }, [currentWeekStart]);
    
    const isSameDay = (d1: Date, d2: Date) => d1.getTime() === d2.getTime();

    return (
        <div className="relative mx-auto flex min-h-screen w-full max-w-md flex-col bg-background-dark overflow-hidden shadow-2xl">
            <header className="flex items-center px-6 pt-6 pb-2 justify-between z-10 bg-background-dark">
                <div className="w-10 h-10"></div>
                <h2 className="text-white text-xl font-bold leading-tight tracking-[-0.015em] flex-1 text-center">আজকের দিন</h2>
                <button
                    onClick={handleToggleReminders}
                    className={`flex size-10 items-center justify-center rounded-full transition-colors ${remindersOn ? 'bg-primary/20 text-primary' : 'hover:bg-white/10 text-white'}`}
                    aria-label="খাবার রিমাইন্ডার চালু/বন্ধ করুন"
                >
                    <span
                        className="material-symbols-outlined text-[24px]"
                        style={{ fontVariationSettings: remindersOn ? "'FILL' 1" : "'FILL' 0" }}
                    >
                        notifications
                    </span>
                </button>
            </header>
            
             <div className="px-4 py-3 sticky top-0 z-20 bg-background-dark/80 backdrop-blur-md border-b border-white/5">
                <div className="flex justify-between items-center mb-3">
                    <button onClick={handlePrevWeek} className="flex size-8 items-center justify-center rounded-full hover:bg-white/10 transition-colors">
                        <span className="material-symbols-outlined text-xl">chevron_left</span>
                    </button>
                    <div className="text-center">
                        <p className="text-white font-bold text-base">{bengaliMonths[currentWeekStart.getMonth()]} {toBengaliNumber(currentWeekStart.getFullYear())}</p>
                    </div>
                     <button onClick={handleNextWeek} className="flex size-8 items-center justify-center rounded-full hover:bg-white/10 transition-colors">
                        <span className="material-symbols-outlined text-xl">chevron_right</span>
                    </button>
                </div>
                <div className="grid grid-cols-7 gap-1">
                    {weekDays.map(day => (
                        <button 
                            key={day.toISOString()}
                            onClick={() => setSelectedDate(day)}
                            className={`flex flex-col items-center justify-center gap-1.5 py-2 px-1 rounded-xl transition-all ${isSameDay(day, selectedDate) ? 'bg-primary text-black' : 'hover:bg-surface-dark'}`}
                        >
                            <span className={`text-xs font-medium ${isSameDay(day, selectedDate) ? 'text-black/70' : 'text-slate-400'}`}>{shortBengaliDays[day.getDay()]}</span>
                            <span className={`flex items-center justify-center font-bold text-base h-7 w-7 rounded-full relative ${
                                isSameDay(day, selectedDate) ? '' : isSameDay(day, today) ? 'text-primary' : 'text-white'
                            }`}>
                                {toBengaliNumber(day.getDate())}
                                {isSameDay(day, today) && !isSameDay(day, selectedDate) && <div className="absolute -bottom-1 h-1 w-1 bg-primary rounded-full"></div>}
                            </span>
                        </button>
                    ))}
                </div>
                 <div className="flex justify-center mt-2">
                    <button onClick={handleGoToToday} className="text-primary text-xs font-bold py-1 px-3 rounded-full hover:bg-primary/10 transition-colors">আজ</button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar pb-28 px-6 pt-4">
                <div className="mb-8">
                    <div className="flex justify-between items-end mb-4">
                        <h2 className="text-white text-[22px] font-bold leading-tight">পুষ্টির লক্ষ্য</h2>
                        <span className="text-primary text-sm font-bold bg-primary/10 px-3 py-1 rounded-full">{toBengaliNumber(progressPercent)}% পূরণ</span>
                    </div>
                    <div className="grid grid-cols-3 gap-3 mb-6">
                        <div className="flex flex-col gap-1 rounded-2xl bg-surface-dark border border-white/5 p-3 items-center text-center shadow-sm">
                            <div className="h-8 w-8 rounded-full bg-orange-900/30 flex items-center justify-center text-orange-400 mb-1"><span className="material-symbols-outlined text-[18px]">local_fire_department</span></div>
                            <p className="text-white text-lg font-bold leading-tight">{toBengaliNumber(consumed.calories)}</p><p className="text-slate-400 text-xs font-medium">ক্যালোরি</p>
                        </div>
                        <div className="flex flex-col gap-1 rounded-2xl bg-surface-dark border border-white/5 p-3 items-center text-center shadow-sm">
                            <div className="h-8 w-8 rounded-full bg-blue-900/30 flex items-center justify-center text-blue-400 mb-1"><span className="material-symbols-outlined text-[18px]">fitness_center</span></div>
                            <p className="text-white text-lg font-bold leading-tight">{toBengaliNumber(consumed.protein)}<span className="text-sm">গ্রা</span></p><p className="text-slate-400 text-xs font-medium">প্রোটিন</p>
                        </div>
                        <div className="flex flex-col gap-1 rounded-2xl bg-surface-dark border border-white/5 p-3 items-center text-center shadow-sm">
                            <div className="h-8 w-8 rounded-full bg-red-900/30 flex items-center justify-center text-red-400 mb-1"><span className="material-symbols-outlined text-[18px]">bloodtype</span></div>
                            <p className="text-white text-lg font-bold leading-tight">{toBengaliNumber(consumed.iron)}<span className="text-sm">মিগ্রা</span></p><p className="text-slate-400 text-xs font-medium">আয়রন</p>
                        </div>
                    </div>
                    <div className="flex flex-col gap-2">
                        <div className="flex justify-between text-xs font-medium text-slate-400"><span>দৈনিক অগ্রগতি</span><span>{toBengaliNumber(consumed.calories)} / {toBengaliNumber(goalCalories)} ক্যালোরি</span></div>
                        <div className="h-3 w-full rounded-full bg-white/10 overflow-hidden"><div className="h-full rounded-full bg-primary" style={{width: `${progressPercent}%`}}></div></div>
                    </div>
                </div>

                <div className="mb-8 p-4 rounded-2xl bg-[#15232d] border border-blue-900/30">
                    <div className="flex justify-between items-center mb-3">
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-blue-400">water_drop</span>
                            <h3 className="font-bold text-white">পানি পান</h3>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-blue-400">{toBengaliNumber(currentHydration)}/{toBengaliNumber(hydrationGoal)} গ্লাস</span>
                            <button onClick={() => setIsGoalModalOpen(true)} className="w-7 h-7 rounded-full bg-blue-500/20 text-blue-300 flex items-center justify-center hover:bg-blue-500/40 transition-colors">
                                <span className="material-symbols-outlined text-base">edit</span>
                            </button>
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-1 justify-center">
                        {[...Array(hydrationGoal)].map((_, i) => (
                            <button key={i} onClick={() => handleHydrationChange(i < currentHydration ? i : i + 1)} className="flex items-center justify-center p-0.5">
                                <span className={`material-symbols-outlined text-[28px] transition-colors ${i < currentHydration ? 'text-blue-400' : 'text-slate-600 hover:text-slate-500'}`}>
                                    {i < currentHydration ? 'local_drink' : 'water_full' }
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
                
                <div className="flex flex-col gap-6 relative">
                    <div className="absolute left-[22px] top-4 bottom-4 w-0.5 bg-white/10 z-0"></div>
                     {meals.map((meal, index) => (
                        <MealCard
                            key={`${dateKey}-${index}`}
                            meal={meal}
                            showCompletionToggle={true}
                            isComplete={meal.isComplete}
                            onToggle={() => toggleMealCompletion(index)}
                        />
                     ))}
                    {meals.length === 0 && <div className="text-center py-10 text-slate-400">এই দিনের জন্য কোনো রুটিন লোড হচ্ছে...</div>}
                    <div className="flex justify-center mt-2">
                        <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 text-slate-300 text-sm font-bold hover:bg-white/10 transition-colors">
                            <span className="material-symbols-outlined">add</span> অন্যান্য খাবার যোগ করুন
                        </button>
                    </div>
                </div>
            </div>
            
            <BottomNav currentScreen={currentScreen} onNavigate={onNavigate} />
            {isGoalModalOpen && <GoalEditModal currentGoal={hydrationGoal} onSave={handleGoalChange} onCancel={() => setIsGoalModalOpen(false)} />}
        </div>
    );
};
export default RoutineScreen;