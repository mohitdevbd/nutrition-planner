import React, { useState, useMemo } from 'react';
import { Screen } from '../types';
import BottomNav from './BottomNav';

interface TipsScreenProps {
    onNavigate: (screen: Screen) => void;
    currentScreen: Screen;
}

const categories = [
    { id: 'all', name: 'সব', icon: 'apps' },
    { id: 'স্বাস্থ্য টিপস', name: 'স্বাস্থ্য', icon: 'stethoscope' },
    { id: 'পুষ্টি তথ্য', name: 'পুষ্টি', icon: 'nutrition' },
    { id: 'ব্যায়ام', name: 'ব্যায়াম', icon: 'self_improvement' },
    { id: 'মানসিক স্বাস্থ্য', name: 'মানসিক', icon: 'psychology' },
];

const articles = [
    { title: 'গর্ভাবস্থায় কী খাবেন? সাশ্রয়ী ও পুষ্টিকর খাবার', category: 'পুষ্টি তথ্য', readTime: '৫ মিনিট পঠন', image: 'https://example.invalid/sample' },
    { title: 'নিরাপদ গর্ভাবস্থায় হালকা হাঁটার উপকারিতা', category: 'ব্যায়ام', readTime: '৩ মিনিট পঠন', image: 'https://example.invalid/sample' },
    { title: 'গর্ভাবস্থায় মানসিক চাপ মোকাবেলার উপায়', category: 'মানসিক স্বাস্থ্য', readTime: '৬ মিনিট পঠন', image: 'https://example.invalid/sample' }
];

const faqs = [
    { question: 'গর্ভাবস্থায় কি আনারস খাওয়া নিরাপদ?', answer: 'সাধারণত পরিমিত পরিমাণে পাকা আনারস খাওয়া নিরাপদ। তবে, খুব বেশি কাঁচা আনারস জরায়ু সংকোচনের কারণ হতে পারে। আপনার ডাক্তারের সাথে পরামর্শ করা সবচেয়ে ভালো।', category: 'পুষ্টি তথ্য' },
    { question: 'আমার কতটুকু পানি পান করা উচিত?', answer: 'গর্ভাবস্থায় ডিহাইড্রেশন এড়াতে এবং অ্যামনিওটিক ফ্লুইডের মাত্রা ঠিক রাখতে প্রতিদিন অন্তত ৮-১২ গ্লাস (২-৩ লিটার) পানি পান করা উচিত।', category: 'স্বাস্থ্য টিপস' },
    { question: 'ঘুমের জন্য সবচেয়ে ভালো অবস্থান কোনটি?', answer: 'বাম পাশ ফিরে ঘুমানো গর্ভাবস্থায় সবচেয়ে নিরাপদ অবস্থান হিসেবে বিবেচিত হয়। এটি প্লাসেন্টা এবং ভ্রূণে রক্ত ​​​​প্রবাহ উন্নত করে।', category: 'স্বাস্থ্য টিপস' }
];

const TipsScreen: React.FC<TipsScreenProps> = ({ onNavigate, currentScreen }) => {
    const [searchValue, setSearchValue] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');

    const filteredContent = useMemo(() => {
        const lowercasedSearch = searchValue.toLowerCase();

        const filteredArticles = articles.filter(article => {
            const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
            const matchesSearch = article.title.toLowerCase().includes(lowercasedSearch);
            return matchesCategory && matchesSearch;
        });

        const filteredFaqs = faqs.filter(faq => {
            const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
            const matchesSearch = faq.question.toLowerCase().includes(lowercasedSearch) || faq.answer.toLowerCase().includes(lowercasedSearch);
            return matchesCategory && matchesSearch;
        });

        return { filteredArticles, filteredFaqs };
    }, [searchValue, selectedCategory]);

    return (
        <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden max-w-md mx-auto bg-background-dark">
            <header className="sticky top-0 z-50 flex items-center bg-background-dark/95 backdrop-blur-md p-4 pb-2 justify-between border-b border-white/5">
                <button onClick={() => onNavigate(Screen.MealPlan)} className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-white/5 transition-colors">
                    <span className="material-symbols-outlined text-white">arrow_back</span>
                </button>
                <h2 className="text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center font-display">সম্পদ এবং টিপস</h2>
                <button className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-white/5 transition-colors">
                    <span className="material-symbols-outlined text-white">notifications</span>
                </button>
            </header>

            <div className="px-4 py-4 sticky top-[68px] z-40 bg-background-dark">
                 <div className="flex w-full flex-1 items-stretch rounded-xl h-12 bg-surface-highlight">
                    <div className="text-text-secondary flex items-center justify-center pl-4">
                        <span className="material-symbols-outlined">search</span>
                    </div>
                    <input 
                        className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-r-xl bg-transparent text-white focus:outline-0 focus:ring-0 border-none h-full placeholder:text-text-secondary px-2 text-base font-normal leading-normal font-body" 
                        placeholder="টিপস খুঁজুন (যেমন: পুষ্টি, ব্যায়াম)..."
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                    />
                </div>
            </div>

            <div className="flex-1 overflow-y-auto pb-24">
                <section className="px-4 pt-2">
                    <div className="flex flex-col items-stretch justify-start rounded-2xl shadow-lg bg-surface-dark overflow-hidden border border-white/5">
                        <div className="w-full h-48 bg-center bg-cover relative" style={{backgroundImage: `url("https://example.invalid/sample")`}}>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-4">
                                <span className="bg-primary text-background-dark text-xs font-bold px-2 py-1 rounded-md w-fit mb-2">আজকের টিপস</span>
                                <h3 className="text-white text-xl font-bold leading-tight shadow-sm font-display">হাইড্রেটেড থাকুন: সুস্থ মা ও শিশু</h3>
                            </div>
                        </div>
                        <div className="flex w-full grow flex-col gap-3 p-4">
                            <p className="text-text-secondary text-base font-normal leading-relaxed font-body">আপনার এবং আপনার শিশুর সুস্বাস্থ্যের জন্য প্রতিদিন প্রচুর পানি পান করা অত্যন্ত গুরুত্বপূর্ণ। ডিহাইড্রেশন এড়াতে দিনে অন্তত ৮-১০ গ্লাস পানি পান করুন।</p>
                            <button className="group flex w-full cursor-pointer items-center justify-center rounded-xl h-10 px-4 bg-primary hover:bg-primary/90 transition-colors text-background-dark text-sm font-bold leading-normal">
                                <span className="mr-2">আরও পড়ুন</span>
                                <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">arrow_forward</span>
                            </button>
                        </div>
                    </div>
                </section>

                <section>
                    <div className="flex items-center justify-between px-4 pb-2 pt-6">
                        <h3 className="text-white text-lg font-bold leading-tight font-display">বিভাগসমূহ</h3>
                    </div>
                     <div className="flex gap-3 overflow-x-auto px-4 pb-2 no-scrollbar">
                        {categories.map(cat => (
                            <button 
                                key={cat.id} 
                                onClick={() => setSelectedCategory(cat.id)}
                                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${selectedCategory === cat.id ? 'bg-primary text-black' : 'bg-surface-dark text-text-secondary hover:bg-surface-highlight'}`}
                            >
                                <span className="material-symbols-outlined text-base">{cat.icon}</span>
                                <span>{cat.name}</span>
                            </button>
                        ))}
                    </div>
                </section>
                
                <section>
                    <div className="flex items-center justify-between px-4 pb-2 pt-6">
                        <h3 className="text-white text-lg font-bold leading-tight font-display">প্রবন্ধ</h3>
                    </div>
                    <div className="flex flex-col gap-3 px-4">
                        {filteredContent.filteredArticles.map((article, index) => (
                            <div key={index} className="flex items-center gap-4 rounded-xl bg-surface-dark p-3 shadow-sm border border-white/5 cursor-pointer hover:bg-surface-highlight transition-colors">
                                <div className="h-20 w-20 shrink-0 rounded-lg bg-cover bg-center" style={{backgroundImage: `url("${article.image}")`}}></div>
                                <div className="flex flex-col gap-1">
                                    <h4 className="text-white text-base font-bold leading-tight font-display line-clamp-2">{article.title}</h4>
                                    <div className="flex items-center gap-1 text-text-secondary text-xs"><span className="material-symbols-outlined text-[14px]">schedule</span><span>{article.readTime}</span></div>
                                </div>
                            </div>
                        ))}
                         {filteredContent.filteredArticles.length === 0 && <p className="text-text-secondary text-center py-4">কোনো প্রবন্ধ পাওয়া যায়নি।</p>}
                    </div>
                </section>
                
                <section>
                    <div className="px-4 pb-2 pt-6">
                        <h3 className="text-white text-lg font-bold leading-tight font-display">সাধারণ প্রশ্ন ও উত্তর (FAQ)</h3>
                    </div>
                    <div className="px-4 flex flex-col gap-3">
                        {filteredContent.filteredFaqs.map((faq, index) => (
                            <details key={index} className="group rounded-xl bg-surface-dark border border-white/5 overflow-hidden">
                                <summary className="flex cursor-pointer items-center justify-between p-4 text-white font-medium list-none">
                                    <span className="font-display">{faq.question}</span>
                                    <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-180 text-text-secondary">expand_more</span>
                                </summary>
                                <div className="px-4 pb-4 text-text-secondary text-sm font-body leading-relaxed border-t border-surface-highlight pt-3">{faq.answer}</div>
                            </details>
                        ))}
                        {filteredContent.filteredFaqs.length === 0 && <p className="text-text-secondary text-center py-4">কোনো প্রশ্ন ও উত্তর পাওয়া যায়নি।</p>}
                    </div>
                </section>
                <div className="h-6"></div>
            </div>

            <BottomNav currentScreen={currentScreen} onNavigate={onNavigate} />
        </div>
    );
};

export default TipsScreen;