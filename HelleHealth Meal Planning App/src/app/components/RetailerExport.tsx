import React, { useState, useEffect } from 'react';
import { ExternalLink, ShoppingBasket, Loader2, CheckCircle } from 'lucide-react';

export function RetailerExport({ onComplete }: { onComplete: () => void }) {
  const [exportState, setExportState] = useState<'idle' | 'exporting' | 'success'>('idle');

  useEffect(() => {
    if (exportState === 'exporting') {
      const timer = setTimeout(() => {
        setExportState('success');
        setTimeout(() => {
          onComplete();
        }, 1500);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [exportState, onComplete]);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden mt-4">
      <div className="p-5 border-b border-gray-100 bg-orange-50 flex items-center">
        <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center mr-3 font-bold">
          S
        </div>
        <div>
          <h3 className="font-semibold text-lg text-gray-900 leading-tight">Sainsbury's GOL</h3>
          <p className="text-xs text-orange-700 font-medium">Groceries Online Integration</p>
        </div>
      </div>
      
      <div className="p-6 text-center">
        {exportState === 'idle' && (
          <>
            <ShoppingBasket className="w-12 h-12 text-orange-200 mx-auto mb-4" />
            <p className="text-gray-600 text-sm mb-6">
              Ready to push your optimised ingredients to your Sainsbury's basket via the Cherrypick API.
            </p>
            <button 
              onClick={() => setExportState('exporting')}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-2.5 px-4 rounded-xl transition-colors flex items-center justify-center"
            >
              Export to Basket
              <ExternalLink className="w-4 h-4 ml-2" />
            </button>
          </>
        )}

        {exportState === 'exporting' && (
          <div className="py-4">
            <Loader2 className="w-8 h-8 text-orange-500 animate-spin mx-auto mb-3" />
            <p className="text-sm font-medium text-gray-700">Matching items to SKUs...</p>
            <p className="text-xs text-gray-500 mt-1">Communicating with Sainsbury's API</p>
          </div>
        )}

        {exportState === 'success' && (
          <div className="py-4">
            <CheckCircle className="w-10 h-10 text-emerald-500 mx-auto mb-3" />
            <p className="text-sm font-medium text-gray-900">Successfully exported!</p>
            <p className="text-xs text-gray-500 mt-1">Your basket is ready.</p>
          </div>
        )}
      </div>
    </div>
  );
}
