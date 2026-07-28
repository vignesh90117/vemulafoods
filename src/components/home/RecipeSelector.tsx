'use client';

import React, { useState, useEffect } from 'react';
import { ChefHat, Clock, Sparkles, Utensils, Play, Pause, RotateCcw, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Recipe {
  name: string;
  meal: 'breakfast' | 'lunch' | 'dinner' | 'dessert';
  grain: 'rice' | 'dal' | 'jowar' | 'ragi';
  prepTime: string;
  cookTime: string;
  difficulty: 'Easy' | 'Medium' | 'Chef Choice';
  ingredients: string[];
  instructions: string[];
  timerDuration: number; // in seconds
}

const RECIPES: Recipe[] = [
  {
    name: 'Classic Basmati Pulav',
    meal: 'lunch',
    grain: 'rice',
    prepTime: '15 mins',
    cookTime: '20 mins',
    difficulty: 'Easy',
    ingredients: ['1 cup Basmati Rice', '2 cups Water', 'Mixed Veggies', 'Whole Spices', '1 tbsp Ghee'],
    instructions: [
      'Wash and soak Vemula Basmati Rice in water for 20 minutes.',
      'Heat ghee, sauté whole cardamom, cinnamon, cloves, and onions.',
      'Add veggies, soaked rice, water, and salt. Simmer on low flame till cooked.'
    ],
    timerDuration: 1200 // 20 mins
  },
  {
    name: 'Royal Basmati Biryani',
    meal: 'dinner',
    grain: 'rice',
    prepTime: '30 mins',
    cookTime: '35 mins',
    difficulty: 'Chef Choice',
    ingredients: ['2 cups Aged Basmati Rice', 'Paneer/Chicken', 'Biryani Masala', 'Saffron Milk', 'Ghee'],
    instructions: [
      'Boil Basmati Rice till 70% cooked with whole spices.',
      'Layer parboiled rice with marinated paneer/chicken and saffron milk.',
      'Cover tightly (Dum) and cook on slow heat.'
    ],
    timerDuration: 2100 // 35 mins
  },
  {
    name: 'Rich Moong Dal Halwa',
    meal: 'dessert',
    grain: 'dal',
    prepTime: '20 mins',
    cookTime: '30 mins',
    difficulty: 'Chef Choice',
    ingredients: ['1 cup Moong Dal', '1 cup Sugar', '1 cup Ghee', 'Cardamom powder', 'Dry Fruits'],
    instructions: [
      'Soak, drain, and grind Moong Dal into a coarse paste.',
      'Sauté paste in warm ghee on a low flame till golden brown.',
      'Add sugar syrup, cardamom, and cook till ghee separates. Top with nuts.'
    ],
    timerDuration: 1800 // 30 mins
  },
  {
    name: 'Healthy Toor Dal Tadka',
    meal: 'lunch',
    grain: 'dal',
    prepTime: '10 mins',
    cookTime: '25 mins',
    difficulty: 'Easy',
    ingredients: ['1 cup Toor Dal', '1 Tomato', '1 Onion', 'Ghee Tadka Spices', 'Lemon juice'],
    instructions: [
      'Pressure cook Toor Dal with turmeric, salt, and tomatoes.',
      'Prepare tadka with ghee, mustard seeds, cumin, garlic, and red chilies.',
      'Pour sizzling tadka over cooked dal and finish with lemon juice.'
    ],
    timerDuration: 1500 // 25 mins
  },
  {
    name: 'Whole Jowar Breakfast Khichdi',
    meal: 'breakfast',
    grain: 'jowar',
    prepTime: '20 mins',
    cookTime: '20 mins',
    difficulty: 'Medium',
    ingredients: ['1 cup Jowar grains', '1/2 cup Moong Dal', 'Ginger-green chili paste', 'Spices', 'Ghee'],
    instructions: [
      'Soak Jowar grains overnight. Pressure cook until tender.',
      'Heat ghee, sauté ginger, cumin, and vegetables.',
      'Mix Jowar, Moong dal, spices, and simmer with water till mushy.'
    ],
    timerDuration: 1200 // 20 mins
  },
  {
    name: 'Warm Jowar Roti Wrap',
    meal: 'dinner',
    grain: 'jowar',
    prepTime: '15 mins',
    cookTime: '10 mins',
    difficulty: 'Medium',
    ingredients: ['1 cup Jowar Flour', 'Hot Water', 'Salt', 'Ghee for brushing'],
    instructions: [
      'Knead Jowar flour with boiling hot water into a soft dough.',
      'Flatten dough balls using hands on a damp cloth.',
      'Cook on a hot iron tawa (griddle) brushing with water until puffed.'
    ],
    timerDuration: 600 // 10 mins
  },
  {
    name: 'Traditional Ragi Malt porridge',
    meal: 'breakfast',
    grain: 'ragi',
    prepTime: '5 mins',
    cookTime: '10 mins',
    difficulty: 'Easy',
    ingredients: ['3 tbsp Ragi Flour', '1 cup Milk/Buttermilk', 'Jaggery/Salt', 'Cardamom'],
    instructions: [
      'Mix Ragi flour in water ensuring no lumps remain.',
      'Cook mixture on low flame while stirring constantly until it thickens.',
      'Mix in jaggery and warm milk (or buttermilk and salt) and serve hot.'
    ],
    timerDuration: 600 // 10 mins
  },
  {
    name: 'Crisp Ragi Dosa',
    meal: 'dinner',
    grain: 'ragi',
    prepTime: '10 mins',
    cookTime: '15 mins',
    difficulty: 'Easy',
    ingredients: ['1 cup Ragi Flour', '1/2 cup Curd', 'Rice flour (2 tbsp)', 'Chili & Coriander'],
    instructions: [
      'Prepare a thin batter with Ragi, rice flour, curd, water, and spices.',
      'Pour ladlefuls on a very hot tawa from outside to inside.',
      'Drizzle ghee and cook till crisp. Do not flip; serve hot.'
    ],
    timerDuration: 900 // 15 mins
  },
  {
    name: 'Premium Ragi Halwa Pudding',
    meal: 'dessert',
    grain: 'ragi',
    prepTime: '10 mins',
    cookTime: '20 mins',
    difficulty: 'Medium',
    ingredients: ['1 cup Ragi Flour', '3/4 cup Jaggery', '1/2 cup Ghee', 'Cardamom', 'Cashews'],
    instructions: [
      'Dissolve jaggery in warm water to make syrup.',
      'Sauté Ragi flour in ghee. Slowly add jaggery syrup while stirring.',
      'Cook till thick, add remaining ghee, cardamom, and top with roasted nuts.'
    ],
    timerDuration: 1200 // 20 mins
  }
];

export const RecipeSelector: React.FC = () => {
  const [meal, setMeal] = useState<'breakfast' | 'lunch' | 'dinner' | 'dessert'>('breakfast');
  const [grain, setGrain] = useState<'rice' | 'dal' | 'jowar' | 'ragi'>('ragi');
  const [activeRecipe, setActiveRecipe] = useState<Recipe | null>(null);

  // Timer states
  const [timerRunning, setTimerRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);

  // Select matched recipe on input change
  useEffect(() => {
    const matched = RECIPES.find(r => r.meal === meal && r.grain === grain);
    if (matched) {
      setActiveRecipe(matched);
      setTimeLeft(matched.timerDuration);
      setTimerRunning(false);
    } else {
      // Fallback: match just by grain if strict combination doesn't exist
      const fallback = RECIPES.find(r => r.grain === grain);
      if (fallback) {
        setActiveRecipe(fallback);
        setTimeLeft(fallback.timerDuration);
        setTimerRunning(false);
      }
    }
  }, [meal, grain]);

  // Timer countdown loop
  useEffect(() => {
    if (!timerRunning || timeLeft <= 0) return;
    const interval = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timerRunning, timeLeft]);

  const formatTimeLeft = () => {
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleTimerToggle = () => {
    setTimerRunning(!timerRunning);
  };

  const handleTimerReset = () => {
    setTimerRunning(false);
    if (activeRecipe) setTimeLeft(activeRecipe.timerDuration);
  };

  return (
    <div className="bg-white/40 backdrop-blur-md border border-white/30 rounded-3xl p-6 sm:p-8 shadow-lg max-w-4xl mx-auto space-y-8">
      
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs uppercase font-extrabold text-amber-600 tracking-widest block">Interactive Kitchen</span>
        <h3 className="font-serif text-2xl font-bold text-gray-900 flex items-center justify-center space-x-2">
          <ChefHat className="h-6 w-6 text-emerald-800" />
          <span>Vemula Culinary Recipe Helper</span>
        </h3>
        <p className="text-xs text-gray-500 font-medium leading-relaxed">
          Match our traditional grains to your daily dining schedule. Select meal preferences below to unlock interactive recipes.
        </p>
      </div>

      {/* Selectors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        
        {/* Selector Left: Meal Select */}
        <div className="space-y-2.5">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block">1. Select Meal Timing</span>
          <div className="grid grid-cols-2 gap-3">
            {[
              { id: 'breakfast', label: 'Breakfast', desc: 'Light & Energizing' },
              { id: 'lunch', label: 'Lunch', desc: 'Wholesome & Traditional' },
              { id: 'dinner', label: 'Dinner', desc: 'Hearty & Comforting' },
              { id: 'dessert', label: 'Dessert', desc: 'Sweet Celebrations' }
            ].map(m => (
              <button
                key={m.id}
                onClick={() => setMeal(m.id as any)}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-center ${
                  meal === m.id
                    ? 'bg-emerald-800 border-emerald-800 text-white shadow-md shadow-emerald-950/15'
                    : 'bg-white/70 border-gray-150 text-gray-600 hover:border-emerald-800'
                }`}
              >
                <span className="text-xs font-extrabold tracking-wide block">{m.label}</span>
                <span className={`text-[9px] block mt-0.5 ${meal === m.id ? 'text-emerald-200' : 'text-gray-400'}`}>{m.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Selector Right: Grain Type Select */}
        <div className="space-y-2.5">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block">2. Select Primary Grain</span>
          <div className="grid grid-cols-2 gap-3">
            {[
              { id: 'rice', label: 'Basmati Rice', desc: 'Long & Aromatic' },
              { id: 'dal', label: 'Organic Dals', desc: 'Unpolished Pulses' },
              { id: 'jowar', label: 'Whole Jowar', desc: 'Fibers & Minerals' },
              { id: 'ragi', label: 'Finger Millet', desc: 'Gluten-Free Calcium' }
            ].map(g => (
              <button
                key={g.id}
                onClick={() => setGrain(g.id as any)}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-center ${
                  grain === g.id
                    ? 'bg-emerald-800 border-emerald-800 text-white shadow-md shadow-emerald-950/15'
                    : 'bg-white/70 border-gray-150 text-gray-600 hover:border-emerald-800'
                }`}
              >
                <span className="text-xs font-extrabold tracking-wide block">{g.label}</span>
                <span className={`text-[9px] block mt-0.5 ${grain === g.id ? 'text-emerald-200' : 'text-gray-400'}`}>{g.desc}</span>
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* RECIPE FLIP CARD DISPLAY */}
      <AnimatePresence mode="wait">
        {activeRecipe && (
          <motion.div
            key={activeRecipe.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-3xl border border-gray-150 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start hover:shadow-md transition-shadow relative overflow-hidden"
          >
            
            {/* Saffron accent flare */}
            <div className="absolute top-0 right-0 h-16 w-16 bg-gradient-to-bl from-amber-500/10 to-transparent pointer-events-none" />

            {/* Left Recipe Card details */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap gap-2 items-center">
                <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/50 text-[10px] font-extrabold text-amber-800 uppercase tracking-wide">
                  <Utensils className="h-3 w-3" />
                  <span>{activeRecipe.difficulty}</span>
                </span>
                <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-[10px] font-extrabold text-emerald-800 uppercase tracking-wide">
                  <Clock className="h-3 w-3" />
                  <span>Prep: {activeRecipe.prepTime}</span>
                </span>
              </div>

              <h4 className="font-serif text-xl sm:text-2xl font-extrabold text-gray-900 leading-tight">
                {activeRecipe.name}
              </h4>

              {/* Instructions steps */}
              <div className="space-y-3">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Preparation steps</span>
                <ol className="space-y-3 pl-4 list-decimal text-xs text-gray-600 font-medium leading-relaxed">
                  {activeRecipe.instructions.map((inst, index) => (
                    <li key={index}>{inst}</li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Right Recipe Card details (Ingredients & Timer) */}
            <div className="lg:col-span-5 bg-gray-50/50 p-5 rounded-2xl border space-y-5">
              <div className="space-y-2">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">Ingredients Needed</span>
                <div className="flex flex-wrap gap-1.5">
                  {activeRecipe.ingredients.map((ing, index) => (
                    <span 
                      key={index}
                      className="px-2.5 py-1 rounded-lg bg-white border border-gray-150 text-[11px] font-semibold text-gray-700 block shadow-2xs"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

              <hr className="border-gray-200" />

              {/* Cooking timer widget */}
              <div className="space-y-3 text-center">
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Interactive Simmer Timer</span>
                
                <div className="font-mono text-3xl font-extrabold text-emerald-950 block tracking-widest bg-white py-3 rounded-2xl border border-gray-150 shadow-inner">
                  {formatTimeLeft()}
                </div>

                <div className="flex gap-2 justify-center">
                  <button
                    onClick={handleTimerToggle}
                    className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-1 transition-all cursor-pointer focus:outline-none ${
                      timerRunning 
                        ? 'bg-amber-500 text-white hover:bg-amber-600'
                        : 'bg-emerald-800 text-white hover:bg-emerald-950'
                    }`}
                  >
                    {timerRunning ? <Pause className="h-3.5 w-3.5 fill-white" /> : <Play className="h-3.5 w-3.5 fill-white" />}
                    <span>{timerRunning ? 'Pause' : 'Start Timer'}</span>
                  </button>
                  
                  <button
                    onClick={handleTimerReset}
                    className="p-2 border border-gray-200 bg-white hover:bg-gray-50 text-gray-500 rounded-xl transition-all cursor-pointer focus:outline-none"
                    title="Reset Timer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
export default RecipeSelector;
