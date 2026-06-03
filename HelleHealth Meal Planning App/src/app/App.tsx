import { RouterProvider } from 'react-router';
import { router } from './routes';
import { AppProvider } from './context';

export default function App() {
  return (
    <AppProvider>
      <div className="bg-gray-900 min-h-screen flex items-center justify-center sm:p-6">
        <div className="w-full h-screen sm:w-[390px] sm:h-[844px] bg-white sm:rounded-[3rem] sm:border-[8px] border-gray-800 overflow-hidden relative shadow-2xl">
          <RouterProvider router={router} />
        </div>
      </div>
    </AppProvider>
  );
}