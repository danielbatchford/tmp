import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { ArrowLeft, ShoppingCart, Check, ChevronRight } from 'lucide-react';
import { useAppContext } from '../context';

type ShoppingItem = {
  id: string;
  name: string;
  quantity: string;
  purpose: string;
  checked?: boolean;
};

type ShoppingCategory = {
  name: string;
  items: ShoppingItem[];
};

const mockShoppingList: ShoppingCategory[] = [
  {
    name: 'Produce (Vegetables & Herbs)',
    items: [
      { id: '1', name: 'Celeriac', quantity: '1 large bulb', purpose: 'To create the low-carb roast potato alternative for Sunday' },
      { id: '2', name: 'Spiralised courgette', quantity: '400g', purpose: 'To replace pasta in the Monday bolognese' },
      { id: '3', name: 'Cauliflower', quantity: '2 large', purpose: 'For Keto Mac & Cheese and Cauliflower Rice' },
    ]
  },
  {
    name: 'Meat & Seafood',
    items: [
      { id: '4', name: 'Lean minced beef', quantity: '500g', purpose: 'For Bolognese and Burgers' },
      { id: '5', name: 'Sausages (High Meat %)', quantity: '1 pack', purpose: 'For Tuesday Sausage & Mash' },
      { id: '6', name: 'White Fish Fillets', quantity: '400g', purpose: 'For Wednesday Fish pie' },
      { id: '7', name: 'Whole Chicken', quantity: '1.5kg', purpose: 'For Sunday Roast' },
    ]
  },
  {
    name: 'Dairy & Chilled',
    items: [
      { id: '8', name: 'Cheddar Cheese', quantity: '200g', purpose: 'For Keto Mac & Cheese' },
      { id: '9', name: 'Double Cream', quantity: '150ml', purpose: 'For Fish pie sauce' },
    ]
  },
  {
    name: 'Grocery & Pantry',
    items: [
      { id: '10', name: 'Chopped tomatoes', quantity: '2 tins', purpose: 'For Bolognese base' },
    ]
  }
];

export function ShoppingListScreen() {
  const navigate = useNavigate();
  const { planState } = useAppContext();
  const [list, setList] = useState(mockShoppingList);

  if (planState !== 'optimised') {
    return (
      <div className="flex flex-col items-center justify-center h-full p-6 text-center">
        <div className="w-20 h-20 bg-[#DBE7F2] rounded-full flex items-center justify-center mb-4">
          <ShoppingCart size={32} className="text-[#0C39DB]" />
        </div>
        <h2 className="text-xl font-bold text-[#223788] mb-2">No shopping list</h2>
        <p className="text-[#727272] text-sm mb-6">Optimise your meal plan first to generate an accurate shopping list.</p>
        <button 
          onClick={() => navigate('/plan')}
          className="bg-[#0C39DB] text-white px-6 py-3 rounded-full font-medium"
        >
          View Plan
        </button>
      </div>
    );
  }

  const toggleItem = (categoryIndex: number, itemIndex: number) => {
    const newList = [...list];
    newList[categoryIndex].items[itemIndex].checked = !newList[categoryIndex].items[itemIndex].checked;
    setList(newList);
  };

  return (
    <div className="flex flex-col h-full bg-[#F0EFEF]">
      {/* Header */}
      <div className="bg-[#223788] px-6 py-4 pt-12 flex items-center justify-between sticky top-0 z-20 shadow-md">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/plan')} className="text-white">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-xl font-bold text-white">Shopping List</h1>
        </div>
        <div className="bg-[#0C39DB] p-2 rounded-full relative">
          <ShoppingCart size={20} className="text-white" />
          <span className="absolute -top-1 -right-1 bg-[#FFEF59] text-[#C93F16] text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
            {list.reduce((acc, cat) => acc + cat.items.length, 0)}
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 pb-32">
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-6 border border-[#DBE7F2]">
          <h2 className="text-[#223788] font-bold mb-1">Your aggregated list</h2>
          <p className="text-[#727272] text-sm">Ingredients have been de-duplicated and sized for your 7-day clinically optimised plan.</p>
        </div>

        {list.map((category, catIndex) => (
          <div key={category.name} className="mb-6">
            <h3 className="font-bold text-[#223788] text-sm uppercase tracking-wider mb-3 px-2 border-l-4 border-[#42C2A6]">
              {category.name}
            </h3>
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
              {category.items.map((item, itemIndex) => (
                <div 
                  key={item.id} 
                  className={`p-4 flex gap-4 border-b border-gray-50 last:border-0 transition-colors ${
                    item.checked ? 'bg-gray-50' : 'bg-white'
                  }`}
                  onClick={() => toggleItem(catIndex, itemIndex)}
                >
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${
                    item.checked ? 'bg-[#42C2A6] border-[#42C2A6]' : 'border-[#A0A0A0]'
                  }`}>
                    {item.checked && <Check size={14} className="text-white" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <span className={`font-bold text-[#223788] ${item.checked ? 'line-through opacity-50' : ''}`}>
                        {item.name}
                      </span>
                      <span className="text-sm font-medium text-[#0C39DB] bg-[#DBE7F2] px-2 py-0.5 rounded ml-2 whitespace-nowrap">
                        {item.quantity}
                      </span>
                    </div>
                    <p className={`text-xs text-[#727272] mt-1 ${item.checked ? 'opacity-50' : ''}`}>
                      {item.purpose}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Floating Action Button for Export */}
      <div className="fixed bottom-24 left-0 right-0 px-6 flex justify-center z-30 max-w-md mx-auto">
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/export')}
          className="bg-[#C93F16] text-white px-6 py-4 rounded-full font-bold shadow-[0_8px_16px_rgba(201,63,22,0.3)] w-full flex items-center justify-between"
        >
          <div className="flex items-center gap-2">
            <span>Export to Sainsbury's GOL</span>
          </div>
          <ChevronRight size={20} />
        </motion.button>
      </div>
    </div>
  );
}