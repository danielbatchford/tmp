import { createContext, useContext, useState, ReactNode } from 'react';

type Message = {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  type?: 'text' | 'meal-plan-card' | 'shopping-list-card';
};

type Meal = {
  day: string;
  name: string;
  gl: number;
  carbs: number;
  netCarbs: number;
  fibre: number;
  protein: number;
  fat: number;
  energy: number;
};

type AppState = {
  messages: Message[];
  addMessage: (msg: Omit<Message, 'id'>) => void;
  planState: 'empty' | 'baseline' | 'optimised';
  setPlanState: (state: 'empty' | 'baseline' | 'optimised') => void;
  baselinePlan: Meal[];
  optimisedPlan: Meal[];
};

const defaultBaseline: Meal[] = [
  { day: 'Monday', name: 'Spaghetti bolognese', gl: 27.5, carbs: 62, netCarbs: 55.5, fibre: 3.5, protein: 31, fat: 24.5, energy: 616 },
  { day: 'Tuesday', name: 'Sausage & Mash', gl: 35.2, carbs: 45, netCarbs: 40, fibre: 5, protein: 20, fat: 35, energy: 580 },
  { day: 'Wednesday', name: 'Fish pie', gl: 25.0, carbs: 50, netCarbs: 46, fibre: 4, protein: 28, fat: 22, energy: 510 },
  { day: 'Thursday', name: 'Chicken Curry & Rice', gl: 32.1, carbs: 70, netCarbs: 65, fibre: 5, protein: 35, fat: 18, energy: 620 },
  { day: 'Friday', name: 'Mac & Cheese', gl: 29.8, carbs: 55, netCarbs: 52, fibre: 3, protein: 24, fat: 30, energy: 590 },
  { day: 'Saturday', name: 'Beef Burgers & Chips', gl: 40.5, carbs: 85, netCarbs: 78, fibre: 7, protein: 40, fat: 45, energy: 850 },
  { day: 'Sunday', name: 'Roast Chicken with Potatoes', gl: 22.0, carbs: 40, netCarbs: 35, fibre: 5, protein: 45, fat: 20, energy: 550 },
];

const defaultOptimised: Meal[] = [
  { day: 'Monday', name: 'Courgette spaghetti bolognese', gl: 1.96, carbs: 15, netCarbs: 10, fibre: 5, protein: 31, fat: 24.5, energy: 410 },
  { day: 'Tuesday', name: 'Sausage & Cauliflower Mash', gl: 4.5, carbs: 12, netCarbs: 8, fibre: 4, protein: 20, fat: 30, energy: 420 },
  { day: 'Wednesday', name: 'Fish pie with celeriac mash', gl: 6.2, carbs: 18, netCarbs: 12, fibre: 6, protein: 28, fat: 22, energy: 380 },
  { day: 'Thursday', name: 'Chicken Curry & Cauliflower Rice', gl: 5.1, carbs: 15, netCarbs: 10, fibre: 5, protein: 35, fat: 18, energy: 450 },
  { day: 'Friday', name: 'Keto Mac & Cheese (Cauliflower)', gl: 7.8, carbs: 14, netCarbs: 9, fibre: 5, protein: 24, fat: 30, energy: 480 },
  { day: 'Saturday', name: 'Naked Beef Burgers & Salad', gl: 3.5, carbs: 10, netCarbs: 6, fibre: 4, protein: 40, fat: 40, energy: 600 },
  { day: 'Sunday', name: 'Roast Chicken with Roast Celeriac', gl: 8.0, carbs: 20, netCarbs: 14, fibre: 6, protein: 45, fat: 20, energy: 480 },
];

const AppContext = createContext<AppState | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', sender: 'agent', text: 'Hi James, what\'s next?' }
  ]);
  const [planState, setPlanState] = useState<'empty' | 'baseline' | 'optimised'>('empty');

  const addMessage = (msg: Omit<Message, 'id'>) => {
    setMessages((prev) => [...prev, { ...msg, id: Math.random().toString() }]);
  };

  return (
    <AppContext.Provider value={{ messages, addMessage, planState, setPlanState, baselinePlan: defaultBaseline, optimisedPlan: defaultOptimised }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
}