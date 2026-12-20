import React from 'react';
import { Screen, UserData } from '../types';
import BottomNav from './BottomNav';
import { getMealPlanForMonth, DailyPlan, Meal } from '../data/mealData';
import MealCard from './MealCard';

interface MealPlanScreenProps {
    onNavigate: (screen: Screen) => void;
    userData: UserData;
    currentScreen: Screen;
}

const dayNameMap: { [key: string]: string } = {
    'রবি': 'রবিবার',
    'সোম': 'সোমবার',
    'মঙ্গল': 'মঙ্গলবার',
    'বুধ': 'বুধবার',
    'বৃহঃ': 'বৃহস্পতিবার',
    'শুক্র': 'শুক্রবার',
    'শনি': 'শনিবার'
};
const weekDays = ['রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র', 'শনি'];

const toBengaliNumber = (num: number) => num.toString().replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[parseInt(d, 10)]);

const DayCard: React.FC<{dayKey: string, mealPlan: DailyPlan}> = ({ dayKey, mealPlan }) => {
    const dayData = mealPlan[dayKey as keyof typeof mealPlan];
    if (!dayData) return null;

    return (
        <details className="group bg-surface-dark border border-border-dark rounded-2xl overflow-hidden transition-all duration-300">
            <summary className="flex cursor-pointer items-center justify-between p-4 list-none">
                <h3 className="text-lg font-bold text-primary">{dayNameMap[dayKey]}</h3>
                <div className="flex items-center gap-2">
                    <span className="text-sm text-text-secondary group-hover:text-white transition-colors">বিস্তারিত দেখুন</span>
                    <span className="material-symbols-outlined text-text-secondary transition-transform duration-300 group-open:rotate-180">expand_more</span>
                </div>
            </summary>
            <div className="px-4 pb-4 border-t border-border-dark flex flex-col gap-4">
                {dayData.map((meal: Meal, index: number) => (
                    <MealCard
                        key={index}
                        meal={meal}
                        showCompletionToggle={false}
                    />
                ))}
            </div>
        </details>
    );
};

const MealPlanScreen: React.FC<MealPlanScreenProps> = ({ onNavigate, userData, currentScreen }) => {
    const mealPlan = getMealPlanForMonth(userData.pregnancyMonth);
    
    return (
        <div className="relative flex min-h-screen w-full max-w-md mx-auto flex-col bg-background-dark">
            <header className="sticky top-0 z-50 bg-background-dark/95 backdrop-blur-md px-4 py-4 border-b border-border-dark">
                 <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                        <h1 className="text-xl font-bold text-white">সাপ্তাহিক খাবার তালিকা</h1>
                        <p className="text-sm text-text-secondary">আপনার {toBengaliNumber(userData.pregnancyMonth)}ম মাসের জন্য</p>
                    </div>
                    <button onClick={() => onNavigate(Screen.Routine)} className="bg-primary/10 text-primary px-3 py-2 rounded-full text-xs font-bold flex items-center gap-1">
                        <span>আজকের দিন</span>
                        <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>
                 </div>
            </header>

            <main className="flex-1 overflow-y-auto no-scrollbar p-4 pb-24 flex flex-col gap-4">
                <div className="bg-surface-highlight border border-yellow-500/30 rounded-2xl p-4 flex items-start gap-3">
                    <span className="material-symbols-outlined text-yellow-400 text-xl mt-0.5">info</span>
                    <div>
                        <h4 className="font-bold text-white">গুরুত্বপূর্ণ নির্দেশনা</h4>
                        <p className="text-sm text-yellow-300/90 mt-1">এটি একটি সাধারণ খাদ্য তালিকা। আপনার শারীরিক অবস্থা অনুযায়ী যেকোনো খাবার গ্রহণ বা বর্জন করার আগে অবশ্যই আপনার ডাক্তার বা পুষ্টিবিদের সাথে পরামর্শ করুন।</p>
                    </div>
                </div>

                {weekDays.map(dayKey => (
                    <DayCard key={dayKey} dayKey={dayKey} mealPlan={mealPlan} />
                ))}
            </main>
            
            <BottomNav currentScreen={currentScreen} onNavigate={onNavigate} />
        </div>
    );
};

export default MealPlanScreen;