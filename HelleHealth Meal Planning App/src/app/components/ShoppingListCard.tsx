import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { shoppingListMock } from '../data/mockData';

export function ShoppingListCard() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-5 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
        <h3 className="font-semibold text-lg flex items-center text-gray-900">
          <ShoppingCart className="w-5 h-5 mr-2 text-indigo-600" />
          Aggregated Shopping List
        </h3>
        <span className="text-sm text-gray-500 font-medium">7 Meals</span>
      </div>
      <div className="p-5">
        {shoppingListMock.map((category, idx) => (
          <div key={idx} className="mb-6 last:mb-0">
            <h4 className="font-medium text-gray-900 mb-3 pb-1 border-b border-gray-100">{category.category}</h4>
            <ul className="space-y-3">
              {category.items.map((item, itemIdx) => (
                <li key={itemIdx} className="flex items-start">
                  <div className="w-2 h-2 rounded-full bg-indigo-200 mt-1.5 mr-3 flex-shrink-0"></div>
                  <div>
                    <p className="text-gray-900 text-sm">
                      <span className="font-semibold">{item.name}</span> <span className="text-gray-500">— {item.spec}</span>
                    </p>
                    <p className="text-xs text-indigo-600 mt-0.5">{item.purpose}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
