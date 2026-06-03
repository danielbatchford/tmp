import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { ArrowLeft, RefreshCw, Zap } from 'lucide-react';
import { useAppContext } from '../context';

export function PlanScreen() {
  const navigate = useNavigate();
  const { planState, baselinePlan, optimisedPlan } = useAppContext();

  // If the user manually navigates here before generating, show empty state
  if (planState === 'empty') {
    return (
      <div className="flex flex-col items-center justify-center h-full p-6 text-center">
        <div className="w-20 h-20 bg-[#DBE7F2] rounded-full flex items-center justify-center mb-4">
          <Zap size={32} className="text-[#0C39DB]" />
        </div>
        <h2 className="text-xl font-bold text-[#223788] mb-2">No plan yet</h2>
        <p className="text-[#727272] text-sm mb-6">Chat with your assistant to generate a personalised meal plan.</p>
        <button 
          onClick={() => navigate('/')}
          className="bg-[#0C39DB] text-white px-6 py-3 rounded-full font-medium"
        >
          Go to Chat
        </button>
      </div>
    );
  }

  const currentPlan = planState === 'optimised' ? optimisedPlan : baselinePlan;

  const getGlColor = (gl: number) => {
    if (gl < 10) return 'bg-[#42C2A6] text-white'; // Green
    if (gl < 20) return 'bg-[#F87D39] text-white'; // Orange
    return 'bg-[#C93F16] text-white'; // Red
  };

  const getGlBgColor = (gl: number) => {
    if (gl < 10) return 'bg-[#CBEEDF]';
    if (gl < 20) return 'bg-[#F6B198]';
    return 'bg-[#F6B198]'; // Light red/orange
  };

  return (
    <div className="flex flex-col h-full bg-[#F0EFEF]">
      {/* Header */}
      <div className="bg-white px-6 py-4 pt-12 flex items-center gap-4 sticky top-0 z-20 shadow-sm">
        <button onClick={() => navigate('/')} className="text-[#223788]">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-bold text-[#223788]">Evening Meal Plan</h1>
      </div>

      <div className="p-4 space-y-4">
        {planState === 'baseline' && (
          <div className="bg-[#FFEF59] p-4 rounded-2xl flex items-start gap-3 shadow-sm border border-[#FBE854]">
            <Zap className="text-[#C93F16] flex-shrink-0 mt-0.5" size={20} />
            <div>
              <p className="text-[#223788] text-sm font-medium">Elevated Glycemic Load Detected</p>
              <p className="text-[#223788] text-xs mt-1 opacity-80">
                Your baseline plan contains meals that may spike your blood sugar.
              </p>
              <button 
                onClick={() => navigate('/')}
                className="mt-3 bg-[#0C39DB] text-white text-xs px-4 py-2 rounded-full font-medium flex items-center gap-1"
              >
                <RefreshCw size={12} /> Discuss Swaps
              </button>
            </div>
          </div>
        )}

        {planState === 'optimised' && (
          <div className="bg-[#CBEEDF] p-4 rounded-2xl flex items-start gap-3 shadow-sm border border-[#42C2A6]">
            <Zap className="text-[#42C2A6] flex-shrink-0 mt-0.5" size={20} />
            <div>
              <p className="text-[#223788] text-sm font-medium">Clinically Optimised</p>
              <p className="text-[#223788] text-xs mt-1 opacity-80">
                Swaps applied! Glycemic load significantly reduced for your pre-diabetes profile.
              </p>
            </div>
          </div>
        )}

        {/* Meal Cards */}
        {currentPlan.map((meal, index) => (
          <motion.div 
            key={meal.day}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100"
          >
            <div className="flex">
              {/* Left Rail (Day) */}
              <div className="w-10 bg-[#223788] flex flex-col items-center justify-center py-4">
                <span className="text-white text-xs font-bold -rotate-90 whitespace-nowrap tracking-widest uppercase">
                  {meal.day.substring(0, 3)}
                </span>
              </div>
              
              {/* Content */}
              <div className="flex-1 p-4">
                <div className="flex justify-between items-start mb-3 gap-2">
                  <h3 className="font-bold text-[#223788] leading-tight flex-1">
                    {meal.name}
                  </h3>
                  <div className={`flex flex-col items-center justify-center w-12 h-12 rounded-full flex-shrink-0 shadow-inner ${getGlColor(meal.gl)}`}>
                    <span className="text-[10px] font-bold uppercase opacity-80">GL</span>
                    <span className="font-black text-sm leading-none">{meal.gl}</span>
                  </div>
                </div>

                {/* Nutrition Grid */}
                <div className={`grid grid-cols-3 gap-2 p-3 rounded-xl ${getGlBgColor(meal.gl)} bg-opacity-20`}>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-[#727272] uppercase font-bold">Carbs</span>
                    <span className="text-xs font-medium text-[#223788]">{meal.carbs}g</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-[#727272] uppercase font-bold">Net Carbs</span>
                    <span className="text-xs font-medium text-[#223788]">{meal.netCarbs}g</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-[#727272] uppercase font-bold">Fibre</span>
                    <span className="text-xs font-medium text-[#223788]">{meal.fibre}g</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-[#727272] uppercase font-bold">Protein</span>
                    <span className="text-xs font-medium text-[#223788]">{meal.protein}g</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-[#727272] uppercase font-bold">Fat</span>
                    <span className="text-xs font-medium text-[#223788]">{meal.fat}g</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-[#727272] uppercase font-bold">Energy</span>
                    <span className="text-xs font-medium text-[#223788]">{meal.energy} kcal</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
        
        {planState === 'optimised' && (
          <div className="pt-4 pb-8 flex justify-center">
            <button 
              onClick={() => navigate('/shopping')}
              className="bg-[#0C39DB] text-white px-8 py-4 rounded-full font-bold shadow-lg flex items-center gap-2 hover:scale-105 transition-transform"
            >
              Generate Shopping List
            </button>
          </div>
        )}
      </div>
    </div>
  );
}