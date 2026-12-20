import React, { useState, useRef, UIEvent, useEffect } from 'react';

interface WelcomeScreenProps {
    onNavigate: () => void;
    onNavigateToLogin: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onNavigate, onNavigateToLogin }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const scrollRef = useRef<HTMLDivElement>(null);
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const carouselItems = [
        {
            icon: 'assignment',
            title: 'ব্যক্তিগত ডায়েট চার্ট',
            description: 'আপনার ট্রাইমেস্টার ও স্বাস্থ্য তথ্য অনুযায়ী পুষ্টি পরিকল্পনা',
            image: 'https://example.invalid/sample',
        },
        {
            icon: 'soup_kitchen',
            title: 'সাশ্রয়ী ও দেশীয় খাবার',
            description: 'সহজেই লভ্য দেশীয় উপাদানে তৈরি সুস্বাদু ও পুষ্টিকর রেসিপি',
            image: 'https://example.invalid/sample',
        },
        {
            icon: 'notifications_active',
            title: 'সময়মত রিমাইন্ডার',
            description: 'খাবার এবং ঔষধের সময়মত নোটিফিকেশন অ্যালার্ট',
            image: 'https://example.invalid/sample',
        },
    ];

    const handleScroll = (event: UIEvent<HTMLDivElement>) => {
        const scrollLeft = event.currentTarget.scrollLeft;
        const cardWidth = 260 + 16; // width + gap
        const newIndex = Math.round(scrollLeft / cardWidth);
        if (newIndex !== activeIndex) {
            setActiveIndex(newIndex);
        }
    };
    
    const stopAutoScroll = () => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    };

    useEffect(() => {
        intervalRef.current = setInterval(() => {
            if (scrollRef.current) {
                const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
                const cardWidth = 260 + 16; // width + gap
                let newScrollLeft = scrollLeft + cardWidth;
                
                // If it's near the end, loop back to the beginning
                if (newScrollLeft + clientWidth >= scrollWidth - 10) { // 10px tolerance
                    newScrollLeft = 0;
                }
                
                scrollRef.current.scrollTo({ left: newScrollLeft, behavior: 'smooth' });
            }
        }, 4000);

        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, []);


    return (
        <div className="relative flex min-h-screen w-full flex-col overflow-hidden max-w-md mx-auto bg-background-dark">
            <div className="flex items-center justify-between p-6 pb-2 z-10">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined text-xl">eco</span>
                    </div>
                </div>
                <div className="flex items-center bg-surface-dark/50 border border-white/10 rounded-full px-3 py-1 backdrop-blur-md">
                    <span className="text-white text-xs font-bold tracking-wide mr-2">বাংলা</span>
                    <div className="h-4 w-[1px] bg-white/20 mx-1"></div>
                    <span className="text-text-secondary text-xs font-medium tracking-wide ml-1">EN</span>
                </div>
            </div>

            <div className="relative w-full aspect-[4/3] px-6 mt-4">
                <div className="w-full h-full rounded-2xl overflow-hidden relative shadow-lg shadow-primary/5">
                    <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent z-10 opacity-90"></div>
                    <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: "url('https://example.invalid/sample')" }}></div>
                    <div className="absolute top-4 right-4 z-20 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg p-2 flex flex-col items-center">
                        <span className="material-symbols-outlined text-primary text-2xl">health_and_safety</span>
                        <span className="text-[10px] text-white font-medium mt-1">ভেরিফাইড</span>
                    </div>
                </div>
            </div>

            <div className="flex flex-col px-6 pt-6 pb-2 text-center">
                <h1 className="text-white tracking-tight text-2xl sm:text-3xl font-bold leading-tight mb-3">
                    সুস্থ মা, <span className="text-primary">সুস্থ আগামী</span>
                </h1>
                <p className="text-text-secondary text-base font-normal leading-relaxed">
                    আপনার গর্ভাবস্থার প্রতিটি ধাপে সঠিক পুষ্টি নিশ্চিত করতে আমরা আছি আপনার পাশে।
                </p>
            </div>

            <div className="mt-6 pl-6 flex-1">
                <div 
                    ref={scrollRef} 
                    onScroll={handleScroll} 
                    onPointerDown={stopAutoScroll}
                    className="flex overflow-x-auto no-scrollbar gap-4 pb-8 pr-6 snap-x snap-mandatory cursor-grab active:cursor-grabbing"
                >
                    {carouselItems.map((item, index) => (
                        <div key={index} className="snap-center shrink-0 w-[260px] bg-surface-dark border border-white/5 rounded-2xl p-4 flex flex-col shadow-sm">
                            <div className="w-full aspect-[3/2] rounded-xl overflow-hidden mb-4 relative bg-gray-800">
                                <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url('${item.image}')` }}></div>
                                <div className="absolute top-2 left-2 w-8 h-8 bg-background-dark/80 backdrop-blur rounded-full flex items-center justify-center">
                                    <span className="material-symbols-outlined text-primary text-sm">{item.icon}</span>
                                </div>
                            </div>
                            <div className="mt-auto">
                                <h3 className="text-white text-lg font-semibold mb-1">{item.title}</h3>
                                <p className="text-text-secondary text-sm leading-snug">{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="px-6 pb-8 mt-auto w-full bg-background-dark">
                <div className="flex w-full flex-row items-center justify-center gap-2 mb-8">
                    {carouselItems.map((_, index) => (
                         <div key={index} className={`transition-all duration-300 rounded-full ${activeIndex === index ? 'w-2.5 h-2.5 bg-primary' : 'w-2 h-2 bg-surface-dark border border-white/10'}`}></div>
                    ))}
                </div>
                <div className="flex flex-col gap-3">
                    <button onClick={onNavigate} className="w-full bg-primary hover:bg-primary/90 active:scale-[0.98] transition-all rounded-xl py-4 flex items-center justify-center group">
                        <span className="text-background-dark text-lg font-bold mr-2">শুরু করুন</span>
                        <span className="material-symbols-outlined text-background-dark group-hover:translate-x-1 transition-transform">arrow_forward</span>
                    </button>
                    <button onClick={onNavigateToLogin} className="w-full bg-transparent py-3 flex items-center justify-center">
                        <span className="text-text-secondary text-sm">ইতিমধ্যে একাউন্ট আছে? <span className="text-primary font-semibold ml-1">লগ ইন</span></span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default WelcomeScreen;