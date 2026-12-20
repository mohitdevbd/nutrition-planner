import React, { useState, useCallback } from 'react';
import { Screen, UserData } from './types';
import WelcomeScreen from './components/WelcomeScreen';
import MealPlanScreen from './components/MealPlanScreen';
import TipsScreen from './components/TipsScreen';
import RoutineScreen from './components/RoutineScreen';
import StageSelectionScreen from './components/StageSelectionScreen';
import ProfileScreen from './components/ProfileScreen';
import HealthInfoScreen from './components/HealthInfoScreen';
import LoginScreen from './components/LoginScreen';
import SignupScreen from './components/SignupScreen';
import './data/mealData'; // Ensure data is part of the context

const App: React.FC = () => {
    const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.Welcome);
    
    const [userData, setUserData] = useState<UserData>({
        name: '',
        dueDate: '',
        prePregnancyWeight: 0,
        currentWeight: 0,
        heightFeet: 0,
        heightInches: 0,
        pregnancyMonth: 1,
    });

    const navigateTo = useCallback((screen: Screen) => {
        setCurrentScreen(screen);
    }, []);

    const handleStageSelect = (month: number) => {
        setUserData(prevData => ({ ...prevData, pregnancyMonth: month }));
        navigateTo(Screen.Routine);
    };

    const renderScreen = () => {
        switch (currentScreen) {
            case Screen.Welcome:
                return <WelcomeScreen onNavigate={() => navigateTo(Screen.Signup)} onNavigateToLogin={() => navigateTo(Screen.Login)} />;
            case Screen.Login:
                return <LoginScreen onNavigate={navigateTo} onBack={() => navigateTo(Screen.Welcome)} onNavigateToSignup={() => navigateTo(Screen.Signup)} />;
            case Screen.Signup:
                return <SignupScreen 
                    onNavigateToStageSelection={() => navigateTo(Screen.StageSelection)} 
                    onBack={() => navigateTo(Screen.Welcome)} 
                    onNavigateToLogin={() => navigateTo(Screen.Login)}
                    setUserData={setUserData} 
                />;
            case Screen.StageSelection:
                 return <StageSelectionScreen onNavigate={handleStageSelect} onBack={() => navigateTo(Screen.Signup)} setUserData={setUserData} />;
            case Screen.MealPlan:
                return <MealPlanScreen onNavigate={navigateTo} userData={userData} currentScreen={currentScreen} />;
            case Screen.Tips:
                return <TipsScreen onNavigate={navigateTo} currentScreen={currentScreen} />;
            case Screen.Routine:
                return <RoutineScreen onNavigate={navigateTo} userData={userData} currentScreen={currentScreen} />;
            case Screen.Profile:
                return <ProfileScreen onNavigate={navigateTo} userData={userData} currentScreen={currentScreen} />;
            case Screen.HealthInfo:
                return <HealthInfoScreen onNavigate={navigateTo} userData={userData} setUserData={setUserData} />;
            default:
                return <WelcomeScreen onNavigate={() => navigateTo(Screen.Signup)} onNavigateToLogin={() => navigateTo(Screen.Login)} />;
        }
    };

    return (
        <div className="bg-background-dark font-display text-white antialiased selection:bg-primary selection:text-background-dark">
            {renderScreen()}
        </div>
    );
};

export default App;