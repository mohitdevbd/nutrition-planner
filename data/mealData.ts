// Acting as a specialized nutritionist for pregnant women in Bangladesh.
// This file provides balanced, culturally appropriate, and realistic weekly meal plans for each trimester.

export interface Meal {
  time: string;
  ampm: string;
  iconName: string;
  iconColor: string;
  iconBg: string;
  title: string;
  mealType: string;
  description: string;
  benefits: string[];
  isComplete: boolean;
  nutrition: {
    calories: number;
    protein: number;
    iron: number;
  };
}

export interface DailyPlan {
  [key: string]: Meal[];
}

// Trimester 1: Focus on Folate, Iron, and easily digestible foods to combat morning sickness.
const firstTrimesterMealPlan: DailyPlan = {
    'রবি': [
        { time: "০৮:০০", ampm: "AM", iconName: "bakery_dining", iconColor: "text-orange-400", iconBg: "bg-orange-900/20", title: "ওটস, কলা ও আপেল", mealType: "সকালের নাস্তা", description: "ফাইবার ও ভিটামিনের জন্য ওটস, ১টি কলা ও অর্ধেক আপেল।", benefits: ['ফাইবার', 'ভিটামিন', 'শক্তি'], isComplete: false, nutrition: { calories: 300, protein: 10, iron: 4 } },
        { time: "১১:০০", ampm: "AM", iconName: "nutrition", iconColor: "text-yellow-400", iconBg: "bg-yellow-900/20", title: "এক মুঠো বাদাম ও কিসমিস", mealType: "মাঝ-সকালের নাস্তা", description: "স্বাস্থ্যকর ফ্যাট ও শক্তির জন্য মিশ্র বাদাম।", benefits: ['শক্তি', 'ওমেগা-৩'], isComplete: false, nutrition: { calories: 250, protein: 8, iron: 2 } },
        { time: "০১:৩০", ampm: "PM", iconName: "rice_bowl", iconColor: "text-teal-400", iconBg: "bg-teal-900/20", title: "ভাত, মুরগির মাংস ও পালং শাক", mealType: "দুপুরের খাবার", description: "১ কাপ ভাত, মুরগির ঝোল এবং ফলিক এসিডের জন্য পালং শাক।", benefits: ['প্রোটিন', 'আয়রন', 'ফলিক এসিড'], isComplete: false, nutrition: { calories: 600, protein: 30, iron: 7 } },
        { time: "০৫:০০", ampm: "PM", iconName: "egg", iconColor: "text-yellow-300", iconBg: "bg-yellow-900/20", title: "ডিম সেদ্ধ", mealType: "বিকালের নাস্তা", description: "প্রোটিন ও কোলিন সমৃদ্ধ একটি সেদ্ধ ডিম।", benefits: ['প্রোটিন', 'ভিটামিন'], isComplete: false, nutrition: { calories: 80, protein: 6, iron: 1 } },
        { time: "০৯:০০", ampm: "PM", iconName: "dinner_dining", iconColor: "text-indigo-400", iconBg: "bg-indigo-900/20", title: "আটার রুটি ও লাউ ভাজি", mealType: "রাতের খাবার", description: "হজমে সহায়ক ২টি আটার রুটি ও কম মসলার লাউ ভাজি।", benefits: ['ফাইবার', 'আয়রন'], isComplete: false, nutrition: { calories: 400, protein: 10, iron: 5 } }
    ],
    'সোম': [
        { time: "০৮:০০", ampm: "AM", iconName: "bakery_dining", iconColor: "text-orange-400", iconBg: "bg-orange-900/20", title: "লাল আটার রুটি ও ডিম ভাজি", mealType: "সকালের নাস্তা", description: "২টি লাল আটার রুটি, ১টি ডিম ও সবজি ভাজি (গাজর, পেঁপে)।", benefits: ['প্রোটিন', 'আয়রন', 'ফাইবার'], isComplete: false, nutrition: { calories: 350, protein: 15, iron: 5 } },
        { time: "১১:০০", ampm: "AM", iconName: "local_drink", iconColor: "text-blue-300", iconBg: "bg-blue-900/20", title: "লেবুর শরবত ও একটি কলা", mealType: "মাঝ-সকালের নাস্তা", description: "বমি ভাব কমাতে লেবুর শরবত এবং শক্তির জন্য কলা।", benefits: ['ভিটামিন', 'শক্তি'], isComplete: false, nutrition: { calories: 150, protein: 2, iron: 1 } },
        { time: "০১:৩০", ampm: "PM", iconName: "rice_bowl", iconColor: "text-teal-400", iconBg: "bg-teal-900/20", title: "ভাত, মসুর ডাল ও আলু ভর্তা", mealType: "দুপুরের খাবার", description: "ফলিক এসিডের জন্য মসুর ডাল, সাথে ভাত ও আলু ভর্তা।", benefits: ['ফলিক এসিড', 'প্রোটিন', 'শক্তি'], isComplete: false, nutrition: { calories: 550, protein: 25, iron: 8 } },
        { time: "০৫:০০", ampm: "PM", iconName: "spa", iconColor: "text-green-300", iconBg: "bg-green-900/20", title: "শসা", mealType: "বিকালের নাস্তা", description: "পানিশূন্যতা রোধে তাজা শসা।", benefits: ['ভিটামিন', 'ফাইবার'], isComplete: false, nutrition: { calories: 50, protein: 2, iron: 1 } },
        { time: "০৯:০০", ampm: "PM", iconName: "dinner_dining", iconColor: "text-indigo-400", iconBg: "bg-indigo-900/20", title: "নরম খিচুড়ি", mealType: "রাতের খাবার", description: "সবজি (গাজর, মটর) দিয়ে রান্না করা সহজপাচ্য খিচুড়ি।", benefits: ['প্রোটিন', 'আয়রন'], isComplete: false, nutrition: { calories: 450, protein: 20, iron: 6 } }
    ],
    // Other days for 1st Trimester...
    'মঙ্গল': [
        { time: "০৮:০০", ampm: "AM", iconName: "bakery_dining", iconColor: "text-orange-400", iconBg: "bg-orange-900/20", title: "চিড়া, দই ও কলা", mealType: "সকালের নাস্তা", description: "সহজপাচ্য চিড়া, টক দই এবং ১টি কলা।", benefits: ['শক্তি', 'ক্যালসিয়াম'], isComplete: false, nutrition: { calories: 380, protein: 12, iron: 4 } },
        { time: "১১:০০", ampm: "AM", iconName: "nutrition", iconColor: "text-yellow-400", iconBg: "bg-yellow-900/20", title: "কমলা", mealType: "মাঝ-সকালের নাস্তা", description: "ভিটামিন সি ও ফলিক এসিডের জন্য ১টি কমলা।", benefits: ['ভিটামিন', 'ফলিক এসিড'], isComplete: false, nutrition: { calories: 80, protein: 1, iron: 1 } },
        { time: "০১:৩০", ampm: "PM", iconName: "rice_bowl", iconColor: "text-teal-400", iconBg: "bg-teal-900/20", title: "ভাত, মাছের ঝোল ও লাল শাক", mealType: "দুপুরের খাবার", description: "রুই মাছের ঝোল ও আয়রনের জন্য লাল শাক ভাজি।", benefits: ['প্রোটিন', 'আয়রন', 'ওমেগা-৩'], isComplete: false, nutrition: { calories: 500, protein: 20, iron: 9 } },
        { time: "০৫:০০", ampm: "PM", iconName: "local_cafe", iconColor: "text-purple-400", iconBg: "bg-purple-900/20", title: "সেদ্ধ ছোলা", mealType: "বিকালের নাস্তা", description: "প্রোটিন ও ফাইবারের জন্য এক বাটি ছোলা।", benefits: ['প্রোটিন', 'ফাইবার', 'আয়রন'], isComplete: false, nutrition: { calories: 180, protein: 8, iron: 3 } },
        { time: "০৯:০০", ampm: "PM", iconName: "dinner_dining", iconColor: "text-indigo-400", iconBg: "bg-indigo-900/20", title: "চিকেন ও সবজি স্যুপ", mealType: "রাতের খাবার", description: "গাজর, ব্রকলি দিয়ে তৈরি উষ্ণ চিকেন স্যুপ।", benefits: ['প্রোটিন', 'ভিটামিন'], isComplete: false, nutrition: { calories: 300, protein: 22, iron: 5 } }
    ],
    'বুধ': [
        { time: "০৮:৩০", ampm: "AM", iconName: "breakfast_dining", iconColor: "text-red-400", iconBg: "bg-red-900/20", title: "সুজি ও বাদাম", mealType: "সকালের নাস্তা", description: "দুধ দিয়ে রান্না করা সুজি, সাথে আমন্ড ও কাজু বাদام।", benefits: ['শক্তি', 'ক্যালসিয়াম'], isComplete: false, nutrition: { calories: 350, protein: 9, iron: 4 } },
        { time: "১১:৩০", ampm: "AM", iconName: "nutrition", iconColor: "text-yellow-400", iconBg: "bg-yellow-900/20", title: "পেয়ারা", mealType: "মাঝ-সকালের নাস্তা", description: "ভিটামিন-সি এর জন্য একটি পেয়ারা।", benefits: ['ভিটামিন', 'ফাইবার'], isComplete: false, nutrition: { calories: 80, protein: 1, iron: 1 } },
        { time: "০২:০০", ampm: "PM", iconName: "rice_bowl", iconColor: "text-teal-400", iconBg: "bg-teal-900/20", title: "ভাত ও ডিম ভুনা", mealType: "দুপুরের খাবার", description: "১ কাপ ভাত, ১টি ডিম ভুনা ও শসার সালাদ।", benefits: ['প্রোটিন', 'আয়রন'], isComplete: false, nutrition: { calories: 550, protein: 20, iron: 5 } },
        { time: "০৫:৩০", ampm: "PM", iconName: "local_fire_department", iconColor: "text-orange-400", iconBg: "bg-orange-900/20", title: "মিষ্টি আলু সেদ্ধ", mealType: "বিকালের নাস্তা", description: "ফাইবার ও ভিটামিন-এ সমৃদ্ধ মিষ্টি আলু।", benefits: ['ফাইবার', 'ভিটামিন'], isComplete: false, nutrition: { calories: 180, protein: 4, iron: 2 } },
        { time: "০৯:০০", ampm: "PM", iconName: "dinner_dining", iconColor: "text-indigo-400", iconBg: "bg-indigo-900/20", title: "রুটি ও ডাল", mealType: "রাতের খাবার", description: "২টি রুটি ও এক বাটি ঘন মসুর ডাল।", benefits: ['আয়রন', 'প্রোটিন'], isComplete: false, nutrition: { calories: 450, protein: 15, iron: 7 } }
    ],
     'বৃহঃ': [
        { time: "০৮:০০", ampm: "AM", iconName: "bakery_dining", iconColor: "text-orange-400", iconBg: "bg-orange-900/20", title: "পাউরুটি ও জেলি", mealType: "সকালের নাস্তা", description: "২ পিস ব্রাউন ব্রেড, মাখন ও ফলের জেলি।", benefits: ['শক্তি'], isComplete: false, nutrition: { calories: 320, protein: 10, iron: 3 } },
        { time: "১১:০০", ampm: "AM", iconName: "nutrition", iconColor: "text-yellow-400", iconBg: "bg-yellow-900/20", title: "পাকা পেঁপে", mealType: "মাঝ-সকালের নাস্তা", description: "হজমে সহায়ক এক বাটি পাকা পেঁপে।", benefits: ['ভিটামিন', 'ফাইবার'], isComplete: false, nutrition: { calories: 100, protein: 1, iron: 1 } },
        { time: "০১:৩০", ampm: "PM", iconName: "rice_bowl", iconColor: "text-teal-400", iconBg: "bg-teal-900/20", title: "ভাত, ডাল ও বেগুন ভাজি", mealType: "দুপুরের খাবার", description: "ভাত, মসুর ডাল এবং ২টি বেগুন ভাজি।", benefits: ['প্রোটিন', 'আয়রন', 'ফাইবার'], isComplete: false, nutrition: { calories: 500, protein: 18, iron: 8 } },
        { time: "০৫:০০", ampm: "PM", iconName: "local_cafe", iconColor: "text-purple-400", iconBg: "bg-purple-900/20", title: "ফলের সালাদ", mealType: "বিকালের নাস্তা", description: "আপেল, কলা ও পেঁপে দিয়ে তৈরি সালাদ।", benefits: ['ভিটামিন', 'ফাইবার'], isComplete: false, nutrition: { calories: 150, protein: 3, iron: 2 } },
        { time: "০৯:০০", ampm: "PM", iconName: "dinner_dining", iconColor: "text-indigo-400", iconBg: "bg-indigo-900/20", title: "রুটি ও সবজি", mealType: "রাতের খাবার", description: "২টি রুটি ও মিক্সড সবজি (পেঁপে, গাজর, বরবটি)।", benefits: ['ফাইবার', 'ভিটামিন'], isComplete: false, nutrition: { calories: 420, protein: 12, iron: 6 } }
    ],
    'শুক্র': [
        { time: "০৯:০০", ampm: "AM", iconName: "bakery_dining", iconColor: "text-orange-400", iconBg: "bg-orange-900/20", title: "পরোটা ও ডিম", mealType: "সকালের নাস্তা", description: "কম তেলে ভাজা ২টি পরোটা ও ডিমের অমলেট।", benefits: ['শক্তি', 'প্রোটিন'], isComplete: false, nutrition: { calories: 400, protein: 12, iron: 4 } },
        { time: "১২:০০", ampm: "PM", iconName: "nutrition", iconColor: "text-yellow-400", iconBg: "bg-yellow-900/20", title: "ডাবের পানি", mealType: "মাঝ-সকালের নাস্তা", description: "ইলেক্ট্রোলাইটের জন্য একটি ডাবের পানি।", benefits: ['ভিটামিন'], isComplete: false, nutrition: { calories: 70, protein: 2, iron: 1 } },
        { time: "০২:৩০", ampm: "PM", iconName: "rice_bowl", iconColor: "text-teal-400", iconBg: "bg-teal-900/20", title: "ভাত, গরুর মাংস ও সালাদ", mealType: "দুপুরের খাবার", description: "কম মসলার গরুর মাংসের ঝোল, ভাত ও শসার সালাদ।", benefits: ['প্রোটিন', 'আয়রন', 'শক্তি'], isComplete: false, nutrition: { calories: 700, protein: 35, iron: 8 } },
        { time: "০৬:০০", ampm: "PM", iconName: "local_drink", iconColor: "text-blue-300", iconBg: "bg-blue-900/20", title: "দুধ", mealType: "বিকালের নাস্তা", description: "ক্যালসিয়ামের জন্য এক গ্লাস গরম দুধ।", benefits: ['ক্যালসিয়াম', 'শক্তি'], isComplete: false, nutrition: { calories: 160, protein: 7, iron: 1 } },
        { time: "০৯:৩০", ampm: "PM", iconName: "dinner_dining", iconColor: "text-indigo-400", iconBg: "bg-indigo-900/20", title: "ভাত ও মাছ ভাজা", mealType: "রাতের খাবার", description: "অল্প ভাত ও ১ পিস তেলাপিয়া মাছ ভাজা, সাথে ডাল।", benefits: ['প্রোটিন', 'ওমেগা-৩'], isComplete: false, nutrition: { calories: 480, protein: 22, iron: 6 } }
    ],
    'শনি': [
        { time: "০৮:৩০", ampm: "AM", iconName: "bakery_dining", iconColor: "text-orange-400", iconBg: "bg-orange-900/20", title: "সবজি খিচুড়ি", mealType: "সকালের নাস্তা", description: "সহজপাচ্য এবং পুষ্টিকর সবজি খিচুড়ি।", benefits: ['ফাইবার', 'ভিটামিন', 'আয়রন'], isComplete: false, nutrition: { calories: 320, protein: 8, iron: 3 } },
        { time: "১১:০০", ampm: "AM", iconName: "nutrition", iconColor: "text-yellow-400", iconBg: "bg-yellow-900/20", title: "আমলকী", mealType: "মাঝ-সকালের নাস্তা", description: "ভিটামিন সি এর জন্য ২-৩টি আমলকী।", benefits: ['ভিটামিন'], isComplete: false, nutrition: { calories: 40, protein: 1, iron: 1 } },
        { time: "০১:৩০", ampm: "PM", iconName: "rice_bowl", iconColor: "text-teal-400", iconBg: "bg-teal-900/20", title: "ভাত, ভর্তা ও শাক", mealType: "দুপুরের খাবার", description: "আলু ভর্তা, পালং শাক ও মসুর ডাল দিয়ে ভাত।", benefits: ['আয়রন', 'ভিটামিন', 'ফলিক এসিড'], isComplete: false, nutrition: { calories: 520, protein: 15, iron: 6 } },
        { time: "০৫:৩০", ampm: "PM", iconName: "local_cafe", iconColor: "text-purple-400", iconBg: "bg-purple-900/20", title: "টক দই", mealType: "বিকালের নাস্তা", description: "হজমে সাহায্য করার জন্য ১ কাপ টক দই।", benefits: ['ক্যালসিয়াম'], isComplete: false, nutrition: { calories: 120, protein: 6, iron: 1 } },
        { time: "০৯:০০", ampm: "PM", iconName: "dinner_dining", iconColor: "text-indigo-400", iconBg: "bg-indigo-900/20", title: "রুটি ও মুরগির ঝোল", mealType: "রাতের খাবার", description: "২টি রুটি ও ২ টুকরো কম মশলার মুরগির ঝোল।", benefits: ['প্রোটিন', 'আয়রন'], isComplete: false, nutrition: { calories: 500, protein: 28, iron: 7 } }
    ]
};

// Trimester 2: Focus on Calcium, Protein, and increased calories for baby's development.
const secondTrimesterMealPlan: DailyPlan = {
    'রবি': [
        { time: "০৮:০০", ampm: "AM", iconName: "bakery_dining", iconColor: "text-orange-400", iconBg: "bg-orange-900/20", title: "লাল আটার রুটি, ডিম ও সবজি", mealType: "সকালের নাস্তা", description: "২টি রুটি, ১টি ডিম সেদ্ধ এবং ১ বাটি মিক্সড সবজি।", benefits: ['প্রোটিন', 'ফাইবার', 'আয়রন'], isComplete: false, nutrition: { calories: 400, protein: 18, iron: 6 } },
        { time: "১১:০০", ampm: "AM", iconName: "local_drink", iconColor: "text-blue-300", iconBg: "bg-blue-900/20", title: "দুধ ও আম", mealType: "মাঝ-সকালের নাস্তা", description: "১ গ্লাস দুধ এবং অর্ধেক পাকা আম।", benefits: ['ক্যালসিয়াম', 'ভিটামিন'], isComplete: false, nutrition: { calories: 250, protein: 10, iron: 2 } },
        { time: "০১:৩০", ampm: "PM", iconName: "rice_bowl", iconColor: "text-teal-400", iconBg: "bg-teal-900/20", title: "ভাত, মলা মাছ ও ডাল", mealType: "দুপুরের খাবার", description: "ক্যালসিয়ামের জন্য মলা মাছের চচ্চড়ি, সাথে ভাত ও ডাল।", benefits: ['ক্যালসিয়াম', 'প্রোটিন', 'ওমেগা-৩'], isComplete: false, nutrition: { calories: 650, protein: 35, iron: 8 } },
        { time: "০৫:০০", ampm: "PM", iconName: "nutrition", iconColor: "text-yellow-400", iconBg: "bg-yellow-900/20", title: "ছোলা ও শসা", mealType: "বিকালের নাস্তা", description: "এক বাটি সেদ্ধ ছোলা এবং শসার সালাদ।", benefits: ['প্রোটিন', 'ফাইবার'], isComplete: false, nutrition: { calories: 200, protein: 10, iron: 4 } },
        { time: "০৯:০০", ampm: "PM", iconName: "dinner_dining", iconColor: "text-indigo-400", iconBg: "bg-indigo-900/20", title: "রুটি ও মুরগির মাংস", mealType: "রাতের খাবার", description: "২টি রুটি এবং ২-৩ টুকরা মুরগির মাংসের ঝোল।", benefits: ['প্রোটিন', 'আয়রন'], isComplete: false, nutrition: { calories: 550, protein: 30, iron: 7 } }
    ],
    // Other days for 2nd Trimester... (with specific food items)
    'সোম': [
         { time: "০৮:০০", ampm: "AM", iconName: "bakery_dining", iconColor: "text-orange-400", iconBg: "bg-orange-900/20", title: "ওটস ও ফল", mealType: "সকালের নাস্তা", description: "দুধ দিয়ে রান্না করা ওটস, সাথে কলা ও খেজুর।", benefits: ['ফাইবার', 'শক্তি', 'ক্যালসিয়াম'], isComplete: false, nutrition: { calories: 420, protein: 15, iron: 5 } },
        { time: "১১:০০", ampm: "AM", iconName: "local_cafe", iconColor: "text-purple-400", iconBg: "bg-purple-900/20", title: "টক দই ও মধু", mealType: "মাঝ-সকালের নাস্তা", description: "১ কাপ টক দই, সাথে ১ চামচ মধু।", benefits: ['ক্যালসিয়াম', 'প্রোটিন'], isComplete: false, nutrition: { calories: 180, protein: 12, iron: 1 } },
        { time: "০১:৩০", ampm: "PM", iconName: "rice_bowl", iconColor: "text-teal-400", iconBg: "bg-teal-900/20", title: "ভাত, মাছ ও ঢেঁড়স ভাজি", mealType: "দুপুরের খাবার", description: "ভাত, রুই মাছ ভুনা এবং ঢেঁড়স ভাজি।", benefits: ['প্রোটিন', 'ওমেগা-৩', 'ফাইবার'], isComplete: false, nutrition: { calories: 680, protein: 32, iron: 7 } },
        { time: "০৫:০০", ampm: "PM", iconName: "egg", iconColor: "text-yellow-300", iconBg: "bg-yellow-900/20", title: "ডিম ও সালাদ", mealType: "বিকালের নাস্তা", description: "১টি সেদ্ধ ডিম ও টমেটোর সালাদ।", benefits: ['প্রোটিন', 'ভিটামিন'], isComplete: false, nutrition: { calories: 120, protein: 7, iron: 2 } },
        { time: "০৯:০০", ampm: "PM", iconName: "dinner_dining", iconColor: "text-indigo-400", iconBg: "bg-indigo-900/20", title: "সবজি খিচুড়ি", mealType: "রাতের খাবার", description: "ডাল, চাল এবং বিভিন্ন সবজি (ফুলকপি, গাজর) দিয়ে খিচুড়ি।", benefits: ['আয়রন', 'প্রোটিন', 'ফাইবার'], isComplete: false, nutrition: { calories: 500, protein: 20, iron: 8 } }
    ],
    'মঙ্গল': [
        { time: "০৮:০০", ampm: "AM", iconName: "bakery_dining", iconColor: "text-orange-400", iconBg: "bg-orange-900/20", title: "দুধ-সেমাই", mealType: "সকালের নাস্তা", description: "কিসমিস ও বাদাম দিয়ে রান্না করা দুধ-সেমাই।", benefits: ['শক্তি', 'ক্যালসিয়াম'], isComplete: false, nutrition: { calories: 380, protein: 12, iron: 4 } },
        { time: "১১:০০", ampm: "AM", iconName: "nutrition", iconColor: "text-yellow-400", iconBg: "bg-yellow-900/20", title: "আপেল", mealType: "মাঝ-সকালের নাস্তা", description: "ফাইবারের জন্য খোসাসহ ১টি আপেল।", benefits: ['ফাইবার', 'ভিটামিন'], isComplete: false, nutrition: { calories: 95, protein: 1, iron: 1 } },
        { time: "০১:৩০", ampm: "PM", iconName: "rice_bowl", iconColor: "text-teal-400", iconBg: "bg-teal-900/20", title: "ভাত, ডাল ও কলিজা ভুনা", mealType: "দুপুরের খাবার", description: "আয়রনের ঘাটতি পূরণে মুরগির কলিজা ভুনা, সাথে ভাত ও ডাল।", benefits: ['আয়রন', 'প্রোটিন'], isComplete: false, nutrition: { calories: 700, protein: 35, iron: 12 } },
        { time: "০৫:০০", ampm: "PM", iconName: "local_drink", iconColor: "text-blue-300", iconBg: "bg-blue-900/20", title: "লাচ্ছি", mealType: "বিকালের নাস্তা", description: "ঘরে তৈরি ঠাণ্ডা লাচ্ছি।", benefits: ['ক্যালসিয়াম'], isComplete: false, nutrition: { calories: 180, protein: 8, iron: 1 } },
        { time: "০৯:০০", ampm: "PM", iconName: "dinner_dining", iconColor: "text-indigo-400", iconBg: "bg-indigo-900/20", title: "রুটি ও সবজি ভাজি", mealType: "রাতের খাবার", description: "২টি রুটি ও পেঁপে ভাজি।", benefits: ['ফাইবার', 'ভিটামিন'], isComplete: false, nutrition: { calories: 450, protein: 12, iron: 5 } }
    ],
     'বুধ': [
        { time: "০৮:০০", ampm: "AM", iconName: "bakery_dining", iconColor: "text-orange-400", iconBg: "bg-orange-900/20", title: "পরোটা ও মাংস", mealType: "সকালের নাস্তা", description: "২টি পরোটা ও মুরগির মাংসের তরকারি।", benefits: ['শক্তি', 'প্রোটিন'], isComplete: false, nutrition: { calories: 450, protein: 20, iron: 5 } },
        { time: "১১:০০", ampm: "AM", iconName: "nutrition", iconColor: "text-yellow-400", iconBg: "bg-yellow-900/20", title: "কালো জাম", mealType: "মাঝ-সকালের নাস্তা", description: "অ্যান্টিঅক্সিডেন্টের জন্য এক বাটি কালো জাম।", benefits: ['ভিটামিন', 'আয়রন'], isComplete: false, nutrition: { calories: 90, protein: 1, iron: 2 } },
        { time: "০১:৩০", ampm: "PM", iconName: "rice_bowl", iconColor: "text-teal-400", iconBg: "bg-teal-900/20", title: "ভাত ও ইলিশ মাছ", mealType: "দুপুরের খাবার", description: "ভাত ও সর্ষে ইলিশ, সাথে শসার সালাদ।", benefits: ['ওমেগা-৩', 'প্রোটিন'], isComplete: false, nutrition: { calories: 720, protein: 30, iron: 6 } },
        { time: "০৫:০০", ampm: "PM", iconName: "egg", iconColor: "text-yellow-300", iconBg: "bg-yellow-900/20", title: "ডিমের পুডিং", mealType: "বিকালের নাস্তা", description: "ঘরে তৈরি ডিমের পুডিং।", benefits: ['প্রোটিন', 'ক্যালসিয়াম'], isComplete: false, nutrition: { calories: 200, protein: 10, iron: 2 } },
        { time: "০৯:০০", ampm: "PM", iconName: "dinner_dining", iconColor: "text-indigo-400", iconBg: "bg-indigo-900/20", title: "ভাত ও ডাল", mealType: "রাতের খাবার", description: "হালকা খাবার হিসেবে ১ কাপ ভাত ও ঘন মসুর ডাল।", benefits: ['প্রোটিন', 'আয়রন'], isComplete: false, nutrition: { calories: 400, protein: 15, iron: 7 } }
    ],
    'বৃহঃ': [
        { time: "০৮:০০", ampm: "AM", iconName: "bakery_dining", iconColor: "text-orange-400", iconBg: "bg-orange-900/20", title: "পান্তা ভাত", mealType: "সকালের নাস্তা", description: "কাঁচা মরিচ, পেঁয়াজ ও আলু ভর্তা দিয়ে পান্তা ভাত।", benefits: ['শক্তি', 'ভিটামিন'], isComplete: false, nutrition: { calories: 350, protein: 8, iron: 4 } },
        { time: "১১:০০", ampm: "AM", iconName: "nutrition", iconColor: "text-yellow-400", iconBg: "bg-yellow-900/20", title: "তরমুজ", mealType: "মাঝ-সকালের নাস্তা", description: "পানিশূন্যতা রোধে এক বাটি তরমুজ।", benefits: ['ভিটামিন'], isComplete: false, nutrition: { calories: 100, protein: 2, iron: 1 } },
        { time: "০১:৩০", ampm: "PM", iconName: "rice_bowl", iconColor: "text-teal-400", iconBg: "bg-teal-900/20", title: "সবজি পোলাও ও ডিম", mealType: "দুপুরের খাবার", description: "গাজর, মটর দিয়ে রান্না করা সবজি পোলাও ও ১টি ডিম কারি।", benefits: ['শক্তি', 'প্রোটিন', 'ভিটামিন'], isComplete: false, nutrition: { calories: 650, protein: 25, iron: 6 } },
        { time: "০৫:০০", ampm: "PM", iconName: "local_cafe", iconColor: "text-purple-400", iconBg: "bg-purple-900/20", title: "বাদামের শরবত", mealType: "বিকালের নাস্তা", description: "কাঠবাদام দিয়ে তৈরি শরবত।", benefits: ['ওমেগা-৩', 'শক্তি'], isComplete: false, nutrition: { calories: 220, protein: 8, iron: 2 } },
        { time: "০৯:০০", ampm: "PM", iconName: "dinner_dining", iconColor: "text-indigo-400", iconBg: "bg-indigo-900/20", title: "রুটি ও নেহারি", mealType: "রাতের খাবার", description: "২টি রুটি ও গরুর পায়ের নেহারি স্যুপ।", benefits: ['ক্যালসিয়াম', 'প্রোটিন'], isComplete: false, nutrition: { calories: 550, protein: 30, iron: 8 } }
    ],
    'শুক্র': [
        { time: "০৯:০০", ampm: "AM", iconName: "bakery_dining", iconColor: "text-orange-400", iconBg: "bg-orange-900/20", title: "খিচুড়ি ও ডিম ভাজি", mealType: "সকালের নাস্তা", description: "ভুনা খিচুড়ি এবং ১টি ডিম ভাজি।", benefits: ['শক্তি', 'প্রোটিন', 'আয়রন'], isComplete: false, nutrition: { calories: 500, protein: 20, iron: 7 } },
        { time: "১২:০০", ampm: "PM", iconName: "nutrition", iconColor: "text-yellow-400", iconBg: "bg-yellow-900/20", title: "আনারস", mealType: "মাঝ-সকালের নাস্তা", description: "ভিটামিনের জন্য কয়েক টুকরা পাকা আনারস।", benefits: ['ভিটামিন', 'ফাইবার'], isComplete: false, nutrition: { calories: 80, protein: 1, iron: 1 } },
        { time: "০২:৩০", ampm: "PM", iconName: "rice_bowl", iconColor: "text-teal-400", iconBg: "bg-teal-900/20", title: "বিরিয়ানি", mealType: "দুপুরের খাবার", description: "ঘরে তৈরি কম মসলার চিকেন বিরিয়ানি।", benefits: ['প্রোটিন', 'শক্তি'], isComplete: false, nutrition: { calories: 800, protein: 40, iron: 8 } },
        { time: "০৬:০০", ampm: "PM", iconName: "local_drink", iconColor: "text-blue-300", iconBg: "bg-blue-900/20", title: "ফলের রস", mealType: "বিকালের নাস্তা", description: "ঘরে তৈরি মাল্টার রস।", benefits: ['ভিটামিন'], isComplete: false, nutrition: { calories: 150, protein: 2, iron: 1 } },
        { time: "০৯:৩০", ampm: "PM", iconName: "dinner_dining", iconColor: "text-indigo-400", iconBg: "bg-indigo-900/20", title: "হালিম", mealType: "রাতের খাবার", description: "ডাল ও মাংস দিয়ে তৈরি এক বাটি হালিম।", benefits: ['প্রোটিন', 'আয়রন', 'ফাইবার'], isComplete: false, nutrition: { calories: 500, protein: 25, iron: 9 } }
    ],
    'শনি': [
        { time: "০৮:৩০", ampm: "AM", iconName: "bakery_dining", iconColor: "text-orange-400", iconBg: "bg-orange-900/20", title: "নুডলস", mealType: "সকালের নাস্তা", description: "সবজি ও ডিম দিয়ে রান্না করা নুডলস।", benefits: ['শক্তি', 'প্রোটিন'], isComplete: false, nutrition: { calories: 400, protein: 15, iron: 5 } },
        { time: "১১:০০", ampm: "AM", iconName: "nutrition", iconColor: "text-yellow-400", iconBg: "bg-yellow-900/20", title: "কলা", mealType: "মাঝ-সকালের নাস্তা", description: "שশক্তির জন্য ১টি সাগর কলা।", benefits: ['শক্তি'], isComplete: false, nutrition: { calories: 105, protein: 1, iron: 1 } },
        { time: "০১:৩০", ampm: "PM", iconName: "rice_bowl", iconColor: "text-teal-400", iconBg: "bg-teal-900/20", title: "ভাত, ভর্তা ও ভাজি", mealType: "দুপুরের খাবার", description: "আলু ভর্তা, বেগুন ভর্তা, করলা ভাজি ও ডাল দিয়ে ভাত।", benefits: ['আয়রন', 'ভিটামিন', 'ফাইবার'], isComplete: false, nutrition: { calories: 580, protein: 18, iron: 7 } },
        { time: "০৫:৩০", ampm: "PM", iconName: "local_cafe", iconColor: "text-purple-400", iconBg: "bg-purple-900/20", title: "মিষ্টি দই", mealType: "বিকালের নাস্তা", description: "১ কাপ মিষ্টি দই।", benefits: ['ক্যালসিয়াম'], isComplete: false, nutrition: { calories: 180, protein: 7, iron: 1 } },
        { time: "০৯:০০", ampm: "PM", iconName: "dinner_dining", iconColor: "text-indigo-400", iconBg: "bg-indigo-900/20", title: "রুটি ও সবজি", mealType: "রাতের খাবার", description: "২টি রুটি ও মিক্সড সবজি (পটল, আলু, গাজর)।", benefits: ['ফাইবার', 'ভিটামিন'], isComplete: false, nutrition: { calories: 480, protein: 14, iron: 6 } }
    ]
};

// Trimester 3: Highest calorie and protein needs. Focus on Omega-3, Iron, and fiber.
const thirdTrimesterMealPlan: DailyPlan = {
    'রবি': [
        { time: "০৮:০০", ampm: "AM", iconName: "bakery_dining", iconColor: "text-orange-400", iconBg: "bg-orange-900/20", title: "খিচুড়ি ও ডিম", mealType: "সকালের নাস্তা", description: "সবজি খিচুড়ি ও ১টি ডিম ভাজি।", benefits: ['শক্তি', 'প্রোটিন', 'আয়রন'], isComplete: false, nutrition: { calories: 550, protein: 22, iron: 8 } },
        { time: "১১:০০", ampm: "AM", iconName: "nutrition", iconColor: "text-yellow-400", iconBg: "bg-yellow-900/20", title: "এক মুঠো বাদام", mealType: "মাঝ-সকালের নাস্তা", description: "আমন্ড, কাজু ও আখরোট সহ মিশ্র বাদام।", benefits: ['ওমেগা-৩', 'শক্তি'], isComplete: false, nutrition: { calories: 280, protein: 9, iron: 3 } },
        { time: "০১:৩০", ampm: "PM", iconName: "rice_bowl", iconColor: "text-teal-400", iconBg: "bg-teal-900/20", title: "ভাত ও ইলিশ মাছ", mealType: "দুপুরের খাবার", description: "শিশুর মস্তিষ্কের বিকাশে ওমেগা-৩ সমৃদ্ধ ইলিশ মাছ ভাজা ও ভাত।", benefits: ['ওমেগা-৩', 'প্রোটিন'], isComplete: false, nutrition: { calories: 750, protein: 35, iron: 7 } },
        { time: "০৫:০০", ampm: "PM", iconName: "egg", iconColor: "text-yellow-300", iconBg: "bg-yellow-900/20", title: "২টি ডিম সেদ্ধ", mealType: "বিকালের নাস্তা", description: "প্রোটিনের চাহিদা মেটাতে ২টি সেদ্ধ ডিম।", benefits: ['প্রোটিন', 'ভিটামিন'], isComplete: false, nutrition: { calories: 160, protein: 12, iron: 2 } },
        { time: "০৯:০০", ampm: "PM", iconName: "dinner_dining", iconColor: "text-indigo-400", iconBg: "bg-indigo-900/20", title: "রুটি ও মাংসের কিমা", mealType: "রাতের খাবার", description: "২টি রুটি ও মটর দিয়ে রান্না করা মাংসের কিমা।", benefits: ['প্রোটিন', 'আয়রন'], isComplete: false, nutrition: { calories: 600, protein: 32, iron: 8 } }
    ],
    // Other days for 3rd Trimester... (with specific, nutrient-dense food items)
    'সোম': [
        { time: "০৮:০০", ampm: "AM", iconName: "bakery_dining", iconColor: "text-orange-400", iconBg: "bg-orange-900/20", title: "ওটস ও খেজুর", mealType: "সকালের নাস্তা", description: "দুধ দিয়ে রান্না করা ওটস, সাথে ৩-৪টি খেজুর।", benefits: ['শক্তি', 'ফাইবার', 'আয়রন'], isComplete: false, nutrition: { calories: 450, protein: 16, iron: 6 } },
        { time: "১১:০০", ampm: "AM", iconName: "local_drink", iconColor: "text-blue-300", iconBg: "bg-blue-900/20", title: "দুধ ও কলা", mealType: "মাঝ-সকালের নাস্তা", description: "ক্যালসিয়াম ও পটাসিয়ামের জন্য এক গ্লাস দুধ ও ১টি কলা।", benefits: ['ক্যালসিয়াম', 'শক্তি'], isComplete: false, nutrition: { calories: 250, protein: 10, iron: 2 } },
        { time: "০১:৩০", ampm: "PM", iconName: "rice_bowl", iconColor: "text-teal-400", iconBg: "bg-teal-900/20", title: "ভাত, গরুর মাংস ও সবজি", mealType: "দুপুরের খাবার", description: "আয়রনের জন্য ২ টুকরা গরুর মাংস, ভাত ও ব্রকলি।", benefits: ['আয়রন', 'প্রোটিন'], isComplete: false, nutrition: { calories: 800, protein: 40, iron: 10 } },
        { time: "০৫:০০", ampm: "PM", iconName: "local_cafe", iconColor: "text-purple-400", iconBg: "bg-purple-900/20", title: "ফলের সালাদ", mealType: "বিকালের নাস্তা", description: "আপেল, বেদানা ও কলা দিয়ে তৈরি ফলের সালাদ।", benefits: ['ভিটামিন', 'ফাইবার', 'আয়রন'], isComplete: false, nutrition: { calories: 200, protein: 4, iron: 2 } },
        { time: "০৯:০০", ampm: "PM", iconName: "dinner_dining", iconColor: "text-indigo-400", iconBg: "bg-indigo-900/20", title: "ভাত ও মাছের ঝোল", mealType: "রাতের খাবার", description: "সহজপাচ্য পাঙ্গাস মাছের ঝোল দিয়ে ভাত।", benefits: ['প্রোটিন', 'ওমেগা-৩'], isComplete: false, nutrition: { calories: 550, protein: 25, iron: 6 } }
    ],
    'মঙ্গল': [
        { time: "০৮:০০", ampm: "AM", iconName: "bakery_dining", iconColor: "text-orange-400", iconBg: "bg-orange-900/20", title: "পাউরুটি ও পিনাট বাটার", mealType: "সকালের নাস্তা", description: "২ পিস ব্রাউন ব্রেড ও ২ চামচ পিনাট বাটার।", benefits: ['শক্তি', 'প্রোটিন'], isComplete: false, nutrition: { calories: 450, protein: 15, iron: 4 } },
        { time: "১১:০০", ampm: "AM", iconName: "nutrition", iconColor: "text-yellow-400", iconBg: "bg-yellow-900/20", title: "মিষ্টি আলু", mealType: "মাঝ-সকালের নাস্তা", description: "ফাইবার ও ভিটামিনের জন্য ১টি সেদ্ধ মিষ্টি আলু।", benefits: ['ফাইবার', 'ভিটামিন'], isComplete: false, nutrition: { calories: 200, protein: 4, iron: 2 } },
        { time: "০১:৩০", ampm: "PM", iconName: "rice_bowl", iconColor: "text-teal-400", iconBg: "bg-teal-900/20", title: "ভাত, মুরগি ও ডাল", mealType: "দুপুরের খাবার", description: "ভাত, ২ পিস মুরগির রোস্ট এবং ঘন মসুর ডাল।", benefits: ['প্রোটিন', 'আয়রন'], isComplete: false, nutrition: { calories: 750, protein: 38, iron: 9 } },
        { time: "০৫:০০", ampm: "PM", iconName: "local_drink", iconColor: "text-blue-300", iconBg: "bg-blue-900/20", title: "দই", mealType: "বিকালের নাস্তা", description: "১ কাপ মিষ্টি দই।", benefits: ['ক্যালসিয়াম'], isComplete: false, nutrition: { calories: 200, protein: 8, iron: 1 } },
        { time: "০৯:০০", ampm: "PM", iconName: "dinner_dining", iconColor: "text-indigo-400", iconBg: "bg-indigo-900/20", title: "রুটি ও স্যুপ", mealType: "রাতের খাবার", description: "২টি রুটি ও সবজি দিয়ে তৈরি চিকেন কর্ন স্যুপ।", benefits: ['প্রোটিন', 'ভিটামিন'], isComplete: false, nutrition: { calories: 500, protein: 25, iron: 6 } }
    ],
    'বুধ': [
        { time: "০৮:০০", ampm: "AM", iconName: "bakery_dining", iconColor: "text-orange-400", iconBg: "bg-orange-900/20", title: "রুটি, ডিম ও কলা", mealType: "সকালের নাস্তা", description: "২টি রুটি, ১টি ডিম পোচ এবং ১টি কলা।", benefits: ['প্রোটিন', 'শক্তি', 'ফাইবার'], isComplete: false, nutrition: { calories: 480, protein: 18, iron: 5 } },
        { time: "১১:০০", ampm: "AM", iconName: "nutrition", iconColor: "text-yellow-400", iconBg: "bg-yellow-900/20", title: "ড্রাগন ফল", mealType: "মাঝ-সকালের নাস্তা", description: "আয়রন ও ভিটামিনের জন্য অর্ধেক ড্রাগন ফল।", benefits: ['আয়রন', 'ভিটামিন'], isComplete: false, nutrition: { calories: 120, protein: 2, iron: 2 } },
        { time: "০১:৩০", ampm: "PM", iconName: "rice_bowl", iconColor: "text-teal-400", iconBg: "bg-teal-900/20", title: "ভাত, মাছ ও শাক", mealType: "দুপুরের খাবার", description: "ভাত, শিং মাছের ঝোল এবং পুঁই শাক।", benefits: ['প্রোটিন', 'আয়রন', 'ভিটামিন'], isComplete: false, nutrition: { calories: 700, protein: 30, iron: 10 } },
        { time: "০৫:০০", ampm: "PM", iconName: "local_cafe", iconColor: "text-purple-400", iconBg: "bg-purple-900/20", title: "ভুট্টা", mealType: "বিকালের নাস্তা", description: "১টি সেদ্ধ ভুট্টা।", benefits: ['ফাইবার', 'শক্তি'], isComplete: false, nutrition: { calories: 150, protein: 5, iron: 2 } },
        { time: "০৯:০০", ampm: "PM", iconName: "dinner_dining", iconColor: "text-indigo-400", iconBg: "bg-indigo-900/20", title: "ভাত ও সবজি", mealType: "রাতের খাবার", description: "অল্প ভাত ও চাইনিজ সবজি (মুরগি ও চিংড়ি সহ)।", benefits: ['প্রোটিন', 'ভিটামিন'], isComplete: false, nutrition: { calories: 550, protein: 28, iron: 6 } }
    ],
    'বৃহঃ': [
        { time: "০৮:০০", ampm: "AM", iconName: "bakery_dining", iconColor: "text-orange-400", iconBg: "bg-orange-900/20", title: "পরোটা ও কলিজা ভুনা", mealType: "সকালের নাস্তা", description: "২টি পরোটা এবং মুরগির কলিজা ভুনা।", benefits: ['আয়রন', 'প্রোটিন', 'শক্তি'], isComplete: false, nutrition: { calories: 550, protein: 25, iron: 10 } },
        { time: "১১:০০", ampm: "AM", iconName: "nutrition", iconColor: "text-yellow-400", iconBg: "bg-yellow-900/20", title: "বেদানা", mealType: "মাঝ-সকালের নাস্তা", description: "রক্ত বৃদ্ধিতে সহায়ক এক বাটি বেদানা।", benefits: ['আয়রন', 'ভিটামিন'], isComplete: false, nutrition: { calories: 150, protein: 2, iron: 1 } },
        { time: "০১:৩০", ampm: "PM", iconName: "rice_bowl", iconColor: "text-teal-400", iconBg: "bg-teal-900/20", title: "ভাত, মাছ ও সালাদ", mealType: "দুপুরের খাবার", description: "ভাত, পাবদা মাছের দোপেঁয়াজা এবং গাজর-টমেটোর সালাদ।", benefits: ['প্রোটিন', 'ওমেগা-৩'], isComplete: false, nutrition: { calories: 720, protein: 32, iron: 7 } },
        { time: "০৫:০০", ampm: "PM", iconName: "egg", iconColor: "text-yellow-300", iconBg: "bg-yellow-900/20", title: "ডিম চপ", mealType: "বিকালের নাস্তা", description: "ঘরে তৈরি ১টি ডিম চপ।", benefits: ['প্রোটিন', 'শক্তি'], isComplete: false, nutrition: { calories: 250, protein: 10, iron: 3 } },
        { time: "০৯:০০", ampm: "PM", iconName: "dinner_dining", iconColor: "text-indigo-400", iconBg: "bg-indigo-900/20", title: "রুটি ও হাঁসের মাংস", mealType: "রাতের খাবার", description: "২টি চালের রুটি ও ১ টুকরা হাঁসের মাংস।", benefits: ['প্রোটিন', 'আয়রন'], isComplete: false, nutrition: { calories: 650, protein: 35, iron: 9 } }
    ],
    'শুক্র': [
        { time: "০৯:০০", ampm: "AM", iconName: "bakery_dining", iconColor: "text-orange-400", iconBg: "bg-orange-900/20", title: "তেহারি", mealType: "সকালের নাস্তা", description: "ঘরে তৈরি কম মশলার গরুর মাংসের তেহারি।", benefits: ['শক্তি', 'প্রোটিন', 'আয়রন'], isComplete: false, nutrition: { calories: 700, protein: 30, iron: 8 } },
        { time: "১২:০০", ampm: "PM", iconName: "nutrition", iconColor: "text-yellow-400", iconBg: "bg-yellow-900/20", title: "ডাবের পানি", mealType: "মাঝ-সকালের নাস্তা", description: "প্রশান্তির জন্য এক গ্লাস ডাবের পানি।", benefits: ['ভিটামিন'], isComplete: false, nutrition: { calories: 80, protein: 2, iron: 1 } },
        { time: "০২:৩০", ampm: "PM", iconName: "rice_bowl", iconColor: "text-teal-400", iconBg: "bg-teal-900/20", title: "ভাত ও চিংড়ি মাছ", mealType: "দুপুরের খাবার", description: "ভাত ও বড় চিংড়ির মালাইকারি।", benefits: ['প্রোটিন'], isComplete: false, nutrition: { calories: 780, protein: 35, iron: 7 } },
        { time: "০৬:০০", ampm: "PM", iconName: "local_drink", iconColor: "text-blue-300", iconBg: "bg-blue-900/20", title: "দুধ ও খেজুর", mealType: "বিকালের নাস্তা", description: "১ গ্লাস গরম দুধ ও ২টি খেজুর।", benefits: ['ক্যালসিয়াম', 'আয়রন', 'শক্তি'], isComplete: false, nutrition: { calories: 280, protein: 9, iron: 3 } },
        { time: "০৯:৩০", ampm: "PM", iconName: "dinner_dining", iconColor: "text-indigo-400", iconBg: "bg-indigo-900/20", title: "ভাত ও সবজি", mealType: "রাতের খাবার", description: "অল্প ভাত ও এক বাটি চাইনিজ সবজি।", benefits: ['ফাইবার', 'ভিটামিন'], isComplete: false, nutrition: { calories: 500, protein: 15, iron: 6 } }
    ],
    'শনি': [
        { time: "০৮:৩০", ampm: "AM", iconName: "bakery_dining", iconColor: "text-orange-400", iconBg: "bg-orange-900/20", title: "চিড়া ভাজা", mealType: "সকালের নাস্তা", description: "বাদام ও কিসমিস দিয়ে ভাজা চিড়া।", benefits: ['শক্তি', 'আয়রন'], isComplete: false, nutrition: { calories: 450, protein: 10, iron: 5 } },
        { time: "১১:০০", ampm: "AM", iconName: "nutrition", iconColor: "text-yellow-400", iconBg: "bg-yellow-900/20", title: "কিশমিশ", mealType: "মাঝ-সকালের নাস্তা", description: "শক্তি ও আয়রনের জন্য এক মুঠো কিশমিশ।", benefits: ['আয়রন', 'শক্তি'], isComplete: false, nutrition: { calories: 150, protein: 2, iron: 2 } },
        { time: "০১:৩০", ampm: "PM", iconName: "rice_bowl", iconColor: "text-teal-400", iconBg: "bg-teal-900/20", title: "ভাত, কচু শাক ও মাছ", mealType: "দুপুরের খাবার", description: "আয়রনের জন্য ইলিশ মাছের মাথা দিয়ে কচু শাক, সাথে ভাত।", benefits: ['আয়রন', 'ভিটামিন', 'ওমেগা-৩'], isComplete: false, nutrition: { calories: 720, protein: 30, iron: 12 } },
        { time: "০৫:৩০", ampm: "PM", iconName: "local_cafe", iconColor: "text-purple-400", iconBg: "bg-purple-900/20", title: "স্যুপ", mealType: "বিকালের নাস্তা", description: "টমেটোর স্যুপ।", benefits: ['ভিটামিন'], isComplete: false, nutrition: { calories: 120, protein: 4, iron: 2 } },
        { time: "০৯:০০", ampm: "PM", iconName: "dinner_dining", iconColor: "text-indigo-400", iconBg: "bg-indigo-900/20", title: "রুটি ও কাবাব", mealType: "রাতের খাবার", description: "২টি রুটি ও ২টি চিকেন রেশমি কাবাব।", benefits: ['প্রোটিন'], isComplete: false, nutrition: { calories: 600, protein: 35, iron: 7 } }
    ]
};


export const getMealPlanForMonth = (month: number): DailyPlan => {
    if (month >= 1 && month <= 3) {
        return firstTrimesterMealPlan;
    } else if (month >= 4 && month <= 6) {
        return secondTrimesterMealPlan;
    } else { // month >= 7
        return thirdTrimesterMealPlan;
    }
};