import React, { useState } from 'react';
import { benefitDetails } from '../data/benefitData';
import { Meal } from '../data/mealData';

const MealCard: React.FC<{ meal: Meal; showCompletionToggle: boolean; isComplete?: boolean; onToggle?: () => void; }> = ({ meal, showCompletionToggle, isComplete, onToggle }) => {
    const [isExpanded, setIsExpanded] = useState(false);
    
    const { time, ampm, iconName, iconColor, iconBg, title, mealType, description, benefits } = meal;

    return (
        <div className="flex w-full gap-4 relative z-10">
            {showCompletionToggle && (
                <div className="flex flex-col items-center pt-2 gap-1 w-[45px] shrink-0">
                    <span className="text-xs font-bold text-slate-400">{time}</span>
                    <span className="text-[10px] font-medium text-slate-600">{ampm}</span>
                </div>
            )}
            <div className={`flex-1 rounded-2xl bg-surface-dark border ${showCompletionToggle && isComplete ? 'border-primary/30' : 'border-white/5'} p-4 shadow-sm relative overflow-hidden group transition-all`}>
                {showCompletionToggle && (
                    <div className="absolute top-0 right-0 p-3">
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input checked={isComplete} onChange={onToggle} className="sr-only peer" type="checkbox"/>
                            <div className="w-9 h-5 bg-slate-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
                        </label>
                    </div>
                )}
                <div className="flex gap-4">
                    <div className={`h-12 w-12 rounded-xl ${iconBg} flex items-center justify-center shrink-0`}>
                        <span className={`material-symbols-outlined ${iconColor} text-[24px]`}>{iconName}</span>
                    </div>
                    <div className={`flex flex-col gap-1 ${showCompletionToggle ? 'pr-8' : ''}`}>
                        <p className="text-primary text-xs font-bold">{mealType}</p>
                        <h4 className="text-base font-bold text-white leading-tight">{title}</h4>
                        <p className="text-sm text-slate-400 font-body">{description}</p>
                    </div>
                </div>

                <div className="mt-4 pt-4 border-t border-white/5">
                    <button onClick={() => setIsExpanded(!isExpanded)} className="flex justify-between items-center w-full text-left">
                        <h5 className="text-sm font-bold text-white">খাবারের উপকারিতা</h5>
                        <span className={`material-symbols-outlined text-text-secondary transition-transform ${isExpanded ? 'rotate-180' : ''}`}>expand_more</span>
                    </button>
                    {isExpanded && benefits && benefits.length > 0 && (
                        <div className="mt-3 flex flex-col gap-3">
                            {benefits.map(benefit => {
                                const details = benefitDetails[benefit];
                                if (!details) return null;
                                return (
                                    <div key={benefit} className="flex items-start gap-3">
                                        <div className="w-8 h-8 rounded-full bg-surface-highlight flex items-center justify-center shrink-0 mt-1">
                                            <span className={`material-symbols-outlined ${details.color} text-lg`}>{details.icon}</span>
                                        </div>
                                        <div>
                                            <h6 className="font-bold text-white text-sm">{benefit}</h6>
                                            <p className="text-text-secondary text-xs leading-relaxed">{details.description}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

                {showCompletionToggle && (
                    <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-2">
                        {isComplete ? (
                            <button onClick={onToggle} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary text-black text-xs font-bold transition-transform active:scale-95">
                                <span className="material-symbols-outlined text-[16px]">check</span> সম্পন্ন হয়েছে
                            </button>
                        ) : (
                             <button onClick={onToggle} className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 text-slate-300 text-xs font-bold transition-colors hover:bg-white/5">
                                <span className="material-symbols-outlined text-[16px]">check_box_outline_blank</span> আমি খেয়েছি
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default MealCard;
