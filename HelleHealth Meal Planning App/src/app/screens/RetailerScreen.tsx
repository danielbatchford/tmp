import { useNavigate } from 'react-router';
import { ArrowLeft, ShoppingBasket, Truck, Store, ChevronRight, CheckCircle2 } from 'lucide-react';

export function RetailerScreen() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full bg-[#F0EFEF]" style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
      {/* Fake Browser Chrome */}
      <div className="bg-gray-100 px-4 py-3 flex items-center gap-3 border-b border-gray-200">
        <button onClick={() => navigate('/shopping')} className="text-[#223788]">
          <ArrowLeft size={20} />
        </button>
        <div className="flex-1 bg-white rounded-lg px-3 py-1.5 text-xs text-gray-500 text-center flex items-center justify-center border border-gray-200">
          <span className="truncate">https://www.sainsburys.co.uk/gol/basket</span>
        </div>
      </div>

      {/* Sainsbury's Header Mock */}
      <div className="bg-[#F87D39] text-white px-6 py-4 flex items-center justify-between">
        <div className="font-serif font-bold text-2xl tracking-tighter">Sainsbury's</div>
        <div className="relative">
          <ShoppingBasket size={24} />
          <span className="absolute -top-2 -right-2 bg-white text-[#F87D39] text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
            15
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <h1 className="text-xl font-bold text-gray-800 mb-1">Welcome back, James</h1>
          <p className="text-sm text-gray-600">Your Nectar balance: <span className="font-bold text-[#223788]">4,250 points</span></p>
        </div>

        {/* Integration Success Message */}
        <div className="bg-[#E6F4EA] border border-[#34A853] rounded-xl p-4 shadow-sm flex gap-3">
          <CheckCircle2 className="text-[#34A853] flex-shrink-0" size={24} />
          <div>
            <h3 className="font-bold text-[#137333] text-sm">HelleHealth Plan Imported</h3>
            <p className="text-[#137333] text-xs mt-1">
              15 items have been successfully added to your basket via Cherrypick API.
            </p>
          </div>
        </div>

        {/* Slots */}
        <h2 className="font-bold text-gray-800 px-1 mt-6">Book a slot</h2>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white border-2 border-[#F87D39] rounded-xl p-4 flex flex-col items-center text-center shadow-sm cursor-pointer relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-[#F87D39] text-white text-[9px] font-bold px-2 py-0.5 rounded-bl-lg">
              SELECTED
            </div>
            <Truck size={32} className="text-[#F87D39] mb-2" />
            <span className="font-bold text-sm text-gray-800">Delivery</span>
            <span className="text-xs text-gray-500 mt-1">From £1.00</span>
          </div>
          
          <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col items-center text-center shadow-sm cursor-pointer hover:border-[#F87D39]">
            <Store size={32} className="text-gray-400 mb-2" />
            <span className="font-bold text-sm text-gray-800">Click & Collect</span>
            <span className="text-xs text-gray-500 mt-1">Free over £25</span>
          </div>
        </div>

        {/* Basket Preview */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mt-6">
          <div className="bg-gray-50 px-4 py-3 border-b border-gray-100 flex justify-between items-center">
            <span className="font-bold text-gray-800 text-sm">Basket summary (15 items)</span>
            <span className="font-bold text-gray-800">£42.50</span>
          </div>
          
          <div className="p-4 space-y-3">
            {[
              { name: "Sainsbury's Celeriac", price: "£1.10", qty: 1 },
              { name: "Sainsbury's Spiralised Courgette 400g", price: "£2.00", qty: 1 },
              { name: "Sainsbury's British Lean Minced Beef 5% Fat 500g", price: "£3.50", qty: 1 },
              { name: "Taste the Difference Sausages", price: "£3.25", qty: 1 }
            ].map((item, i) => (
              <div key={i} className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-2">
                  <span className="w-5 text-gray-500 text-xs">{item.qty}x</span>
                  <span className="text-gray-700 truncate max-w-[180px]">{item.name}</span>
                </div>
                <span className="font-medium text-gray-800">{item.price}</span>
              </div>
            ))}
            <div className="text-center pt-2">
              <span className="text-xs text-[#0C39DB] font-medium">+ 11 more items</span>
            </div>
          </div>
        </div>
      </div>

      {/* Checkout Bar */}
      <div className="bg-white border-t border-gray-200 p-4 sticky bottom-0">
        <button className="bg-[#F87D39] text-white w-full py-4 rounded-xl font-bold text-lg flex items-center justify-between px-6 shadow-lg">
          <span>Checkout</span>
          <div className="flex items-center gap-2">
            <span>£42.50</span>
            <ChevronRight size={20} />
          </div>
        </button>
        <button 
          onClick={() => navigate('/')}
          className="w-full text-center text-xs text-gray-500 mt-4 underline"
        >
          Return to HelleHealth Assistant
        </button>
      </div>
    </div>
  );
}