import React from 'react';
import { Screen } from '../types';

interface BottomNavProps {
    currentScreen: Screen;
    onNavigate: (screen: Screen) => void;
}

const NavItem: React.FC<{
    screen: Screen;
    currentScreen: Screen;
    onNavigate: (screen: Screen) => void;
    icon: string;
    label: string;
}> = ({ screen, currentScreen, onNavigate, icon, label }) => {
    const isActive = screen === currentScreen;
    return (
        <button onClick={() => onNavigate(screen)} className="flex flex-col items-center justify-center gap-1 group w-16 h-full">
            <span
                className={`material-symbols-outlined text-2xl transition-all ${
                    isActive ? 'text-primary' : 'text-text-secondary group-hover:text-white'
                }`}
                style={{ fontVariationSettings: isActive ? "'FILL' 1, 'wght' 500" : "'wght' 300" }}
            >
                {icon}
            </span>
            <span className={`text-[10px] transition-colors ${isActive ? 'font-bold text-primary' : 'font-medium text-text-secondary group-hover:text-white'}`}>
                {label}
            </span>
        </button>
    );
};

const BottomNav: React.FC<BottomNavProps> = ({ currentScreen, onNavigate }) => {
    return (
        <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto z-50 bg-background-dark border-t border-border-dark">
            <div className="flex justify-around items-center h-16">
                <NavItem screen={Screen.MealPlan} currentScreen={currentScreen} onNavigate={onNavigate} icon="menu_book" label="খাবার তালিকা" />
                <NavItem screen={Screen.Routine} currentScreen={currentScreen} onNavigate={onNavigate} icon="today" label="আজকের দিন" />
                <NavItem screen={Screen.Tips} currentScreen={currentScreen} onNavigate={onNavigate} icon="chat_bubble" label="পরামর্শ" />
                <NavItem screen={Screen.Profile} currentScreen={currentScreen} onNavigate={onNavigate} icon="person" label="প্রোফাইল" />
            </div>
        </nav>
    );
};

export default BottomNav;