import React, { useState } from 'react';
import { Screen, UserData } from '../types';

interface HealthInfoScreenProps {
    onNavigate: (screen: Screen) => void;
    userData: UserData;
    setUserData: React.Dispatch<React.SetStateAction<UserData>>;
}

const toBengaliNumber = (num: number) => num.toString().replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[parseInt(d, 10)]);

type EditableField = keyof UserData;

interface FieldConfig {
    label: string;
    icon: string;
    unit?: string;
    type: 'number' | 'text' | 'height';
}

const fieldConfigMap: Record<EditableField, FieldConfig> = {
    pregnancyMonth: { label: 'গর্ভাবস্থার পর্যায়', icon: 'pregnant_woman', unit: ' মাস', type: 'number' },
    dueDate: { label: 'প্রসবের সম্ভাব্য তারিখ', icon: 'calendar_month', type: 'text' },
    prePregnancyWeight: { label: 'গর্ভধারণের পূর্বে ওজন', icon: 'monitor_weight', unit: ' কেজি', type: 'number' },
    currentWeight: { label: 'বর্তমান ওজন', icon: 'weight', unit: ' কেজি', type: 'number' },
    heightFeet: { label: 'উচ্চতা', icon: 'height', type: 'height' },
    // These are not directly editable from this screen but need to be in the map
    heightInches: { label: 'উচ্চতা', icon: 'height', type: 'height' },
    name: { label: 'নাম', icon: 'person', type: 'text' },
};


const EditInfoModal: React.FC<{
    field: EditableField,
    config: FieldConfig,
    userData: UserData,
    onSave: (field: EditableField, value: any, value2?: any) => void,
    onCancel: () => void
}> = ({ field, config, userData, onSave, onCancel }) => {
    
    const [value, setValue] = useState<string>(
        field === 'heightFeet' ? userData.heightFeet.toString() : (userData[field] || '').toString()
    );
    const [value2, setValue2] = useState<string>(
        field === 'heightFeet' ? userData.heightInches.toString() : ''
    );

    const handleSave = () => {
        if (config.type === 'height') {
            onSave(field, parseInt(value) || 0, parseInt(value2) || 0);
        } else if (config.type === 'number') {
            onSave(field, parseInt(value) || 0);
        } else {
            onSave(field, value);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 animate-fade-in">
            <div className="bg-surface-dark rounded-2xl p-6 w-full max-w-sm border border-border-dark shadow-xl">
                <h3 className="text-lg font-bold text-white mb-2">{config.label} সম্পাদনা করুন</h3>
                <p className="text-text-secondary text-sm mb-4">আপনার নতুন তথ্য দিন।</p>
                {config.type === 'height' ? (
                     <div className="flex flex-col sm:flex-row gap-4">
                        <input type="number" value={value} onChange={(e) => setValue(e.target.value)} className="w-full bg-surface-highlight rounded-lg border-border-dark text-white p-3 text-center text-xl font-bold focus:ring-primary focus:border-primary" placeholder="ফুট"/>
                        <input type="number" value={value2} onChange={(e) => setValue2(e.target.value)} className="w-full bg-surface-highlight rounded-lg border-border-dark text-white p-3 text-center text-xl font-bold focus:ring-primary focus:border-primary" placeholder="ইঞ্চি"/>
                    </div>
                ) : (
                    <input 
                        type={config.type === 'number' ? 'number' : 'text'}
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        className="w-full bg-surface-highlight rounded-lg border-border-dark text-white p-3 text-center text-xl font-bold focus:ring-primary focus:border-primary"
                    />
                )}
                <div className="flex gap-4 mt-6">
                    <button onClick={onCancel} className="flex-1 py-3 rounded-xl bg-surface-highlight text-white font-bold transition-transform active:scale-95">বাতিল</button>
                    <button onClick={handleSave} className="flex-1 py-3 rounded-xl bg-primary text-black font-bold transition-transform active:scale-95">সেভ করুন</button>
                </div>
            </div>
        </div>
    );
};


const HealthInfoScreen: React.FC<HealthInfoScreenProps> = ({ onNavigate, userData, setUserData }) => {
    const [editingField, setEditingField] = useState<EditableField | null>(null);

    const handleSave = (field: EditableField, value: any, value2?: any) => {
        if (field === 'heightFeet') {
            setUserData(prev => ({...prev, heightFeet: value, heightInches: value2 }));
        } else {
            setUserData(prev => ({ ...prev, [field]: value }));
        }
        setEditingField(null);
    };
    
    const displayValue = (field: EditableField) => {
        if (field === 'heightFeet') {
            return `${toBengaliNumber(userData.heightFeet)} ফুট ${toBengaliNumber(userData.heightInches)} ইঞ্চি`;
        }
        const config = fieldConfigMap[field];
        const value = userData[field];

        if (typeof value === 'number') {
            return `${toBengaliNumber(value)}${config.unit || ''}`;
        }
        return value;
    }

    return (
        <div className="relative flex min-h-screen w-full max-w-md mx-auto flex-col bg-background-dark">
            <header className="sticky top-0 z-10 flex w-full items-center justify-between px-4 py-4 bg-background-dark/80 backdrop-blur-md">
                <button onClick={() => onNavigate(Screen.Profile)} className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/10 transition-colors">
                    <span className="material-symbols-outlined text-2xl text-white">arrow_back</span>
                </button>
                <h2 className="text-lg font-bold text-white">স্বাস্থ্য তথ্য</h2>
                <div className="h-10 w-10"></div>
            </header>

            <main className="flex-1 flex flex-col p-4 gap-4">
                {(Object.keys(fieldConfigMap) as EditableField[]).filter(key => key !== 'name' && key !== 'heightInches').map(field => {
                     const config = fieldConfigMap[field];
                     return (
                         <InfoCard 
                            key={field}
                            title={config.label}
                            value={displayValue(field)} 
                            icon={config.icon}
                            onEdit={() => setEditingField(field)}
                         />
                     );
                })}
            </main>
            {editingField && (
                <EditInfoModal
                    field={editingField}
                    config={fieldConfigMap[editingField]}
                    userData={userData}
                    onSave={handleSave}
                    onCancel={() => setEditingField(null)}
                />
            )}
        </div>
    );
};

const InfoCard: React.FC<{title: string, value: string, icon: string, onEdit: () => void}> = ({title, value, icon, onEdit}) => {
    return (
        <div className="bg-surface-dark border border-border-dark rounded-2xl p-4 flex justify-between items-center">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-surface-highlight flex items-center justify-center text-text-secondary">
                    <span className="material-symbols-outlined text-xl">{icon}</span>
                </div>
                <div>
                    <p className="text-xs text-text-secondary">{title}</p>
                    <h3 className="text-base font-bold text-white">{value}</h3>
                </div>
            </div>
            <button onClick={onEdit} className="flex items-center gap-1 text-primary text-sm font-semibold p-2 rounded-lg hover:bg-primary/10 transition-colors">
                <span className="material-symbols-outlined text-base">edit</span>
                <span>সম্পাদনা</span>
            </button>
        </div>
    )
}

export default HealthInfoScreen;