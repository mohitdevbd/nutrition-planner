import React from 'react';
import { Screen, UserData } from '../types';
import BottomNav from './BottomNav';

interface ProfileScreenProps {
    onNavigate: (screen: Screen) => void;
    userData: UserData;
    currentScreen: Screen;
}

const toBengaliNumber = (num: number) => num.toString().replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[parseInt(d, 10)]);

const getPregnancyWeek = (pregnancyMonth: number) => {
    // A rough estimation
    return Math.floor(pregnancyMonth * 4.345);
}

const ProfileScreen: React.FC<ProfileScreenProps> = ({ onNavigate, userData, currentScreen }) => {
    return (
        <div className="relative flex min-h-screen w-full max-w-md mx-auto flex-col overflow-x-hidden pb-24 bg-background-dark">
            <header className="sticky top-0 z-50 bg-background-dark/95 backdrop-blur-md px-4 py-4">
                 <h1 className="text-xl font-bold text-center text-white">প্রোফাইল</h1>
            </header>
            
            <main className="flex-1 flex flex-col p-4 gap-6">
                {/* User Card */}
                <div className="rounded-2xl p-5 flex items-center gap-4 bg-gradient-to-br from-surface-dark to-background-dark border border-border-dark shadow-lg">
                    <div className="relative">
                        <div className="w-16 h-16 rounded-full border-2 border-primary bg-surface-dark flex items-center justify-center">
                            <span className="material-symbols-outlined text-primary text-4xl">person</span>
                        </div>
                        <button className="absolute -bottom-1 -right-1 w-6 h-6 bg-primary text-black rounded-full flex items-center justify-center border-2 border-background-dark">
                            <span className="material-symbols-outlined text-sm">edit</span>
                        </button>
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white">{userData.name || "ব্যবহারকারী"}</h2>
                        <p className="text-sm text-text-secondary">প্রসবের সম্ভাব্য তারিখ: {userData.dueDate || "এখনো সেট করা হয়নি"}</p>
                        <p className="text-xs text-primary font-bold mt-1 bg-primary/10 px-2 py-0.5 rounded-full inline-block">সপ্তাহ: {toBengaliNumber(getPregnancyWeek(userData.pregnancyMonth))}</p>
                    </div>
                </div>

                {/* Health Info Card */}
                <div onClick={() => onNavigate(Screen.HealthInfo)} className="bg-surface-dark border border-border-dark rounded-2xl p-4 flex justify-between items-center cursor-pointer hover:bg-surface-highlight transition-colors">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                            <span className="material-symbols-outlined text-2xl">health_and_safety</span>
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-white">স্বাস্থ্য তথ্য</h3>
                            <p className="text-xs text-text-secondary">আপনার গর্ভাবস্থার তথ্য দেখুন ও সম্পাদনা করুন</p>
                        </div>
                    </div>
                    <span className="material-symbols-outlined text-text-secondary">chevron_right</span>
                </div>

                {/* Settings List */}
                <div className="bg-surface-dark border border-border-dark rounded-2xl p-2 flex flex-col gap-1">
                     <SettingsItem icon="person" title="একাউন্ট" />
                     <SettingsItem icon="notifications" title="নোটিফিকেশন" />
                     <SettingsItem icon="palette" title="অ্যাপের থিম" hasToggle={true} />
                     <SettingsItem icon="language" title="ভাষা" />
                </div>
                 
                 {/* Logout Button */}
                <button 
                    onClick={() => onNavigate(Screen.Welcome)}
                    className="mt-4 w-full bg-surface-dark hover:bg-red-500/10 active:scale-[0.98] transition-all rounded-xl py-3 flex items-center justify-center group">
                    <span className="material-symbols-outlined text-red-400 mr-2">logout</span>
                    <span className="text-red-400 text-base font-bold">লগ আউট</span>
                </button>
            </main>
            
            <BottomNav currentScreen={currentScreen} onNavigate={onNavigate} />
        </div>
    );
};

const SettingsItem: React.FC<{icon: string, title: string, hasToggle?: boolean}> = ({icon, title, hasToggle = false}) => {
    return (
        <div className="flex justify-between items-center p-3 rounded-lg hover:bg-surface-highlight cursor-pointer transition-colors">
            <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-text-secondary">{icon}</span>
                <span className="text-white font-medium">{title}</span>
            </div>
            {hasToggle ? (
                <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-surface-highlight peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
            ) : (
                <span className="material-symbols-outlined text-text-secondary">chevron_right</span>
            )}
        </div>
    );
}

export default ProfileScreen;