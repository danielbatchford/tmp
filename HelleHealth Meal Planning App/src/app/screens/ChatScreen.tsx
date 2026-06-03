import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Send, Sparkles } from 'lucide-react';
import { useAppContext } from '../context';

export function ChatScreen() {
  const { messages, addMessage, planState, setPlanState } = useAppContext();
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const endOfMessagesRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;

    addMessage({ sender: 'user', text: input });
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking and responding based on current state
    setTimeout(() => {
      setIsTyping(false);
      
      if (planState === 'empty') {
        addMessage({ 
          sender: 'agent', 
          text: 'I have generated a baseline meal plan with estimated GL and nutritional values for your requested meals.'
        });
        setPlanState('baseline');
        setTimeout(() => {
          navigate('/plan');
        }, 1500);
      } else if (planState === 'baseline') {
        addMessage({
          sender: 'agent',
          text: 'Since you have pre-diabetes, let\'s discuss some ideas to reduce the glycemic load of these meals and lower your blood glucose. For example, replacing spaghetti with spiralised courgette slashes the meal\'s blood sugar impact by over 90% while keeping it tasty!'
        });
        setPlanState('optimised');
        setTimeout(() => {
          navigate('/plan');
        }, 3000);
      } else if (planState === 'optimised') {
        addMessage({
          sender: 'agent',
          text: 'Great! I\'ve updated the plan. I will now generate the aggregated shopping list.'
        });
        setTimeout(() => {
          navigate('/shopping');
        }, 2000);
      }
    }, 1500);
  };

  const handleQuickAction = (text: string) => {
    setInput(text);
    setTimeout(() => handleSend(), 100);
  };

  return (
    <div className="flex flex-col h-full relative bg-[#F0EFEF]">
      {/* Header */}
      <div className="bg-[#223788] text-white px-6 py-8 rounded-b-3xl shadow-lg relative z-10">
        <h1 className="text-2xl font-bold">What's next, James?</h1>
        <p className="text-[#DBE7F2] text-sm mt-1">Your personal health assistant</p>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.sender === 'agent' && (
              <div className="w-8 h-8 rounded-full bg-[#FFEF59] flex items-center justify-center mr-2 flex-shrink-0 shadow-sm">
                <Sparkles size={16} className="text-[#C93F16]" />
              </div>
            )}
            <div
              className={`max-w-[75%] p-4 rounded-2xl shadow-sm text-sm ${
                msg.sender === 'user'
                  ? 'bg-[#0C39DB] text-white rounded-tr-none'
                  : 'bg-white text-[#223788] rounded-tl-none border border-[#DBE7F2]'
              }`}
            >
              {msg.text}
            </div>
          </motion.div>
        ))}

        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start items-center"
          >
            <div className="w-8 h-8 rounded-full bg-[#FFEF59] flex items-center justify-center mr-2 flex-shrink-0 shadow-sm">
              <Sparkles size={16} className="text-[#C93F16]" />
            </div>
            <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-[#DBE7F2] shadow-sm flex gap-1">
              <div className="w-2 h-2 bg-[#A0A0A0] rounded-full animate-bounce" />
              <div className="w-2 h-2 bg-[#A0A0A0] rounded-full animate-bounce delay-75" />
              <div className="w-2 h-2 bg-[#A0A0A0] rounded-full animate-bounce delay-150" />
            </div>
          </motion.div>
        )}
        <div ref={endOfMessagesRef} className="h-4" />
      </div>

      {/* Quick Actions (only show if waiting for input) */}
      {!isTyping && planState === 'empty' && (
        <div className="px-4 pb-2">
          <button 
            onClick={() => handleQuickAction("Can you create a meal plan for next week? I'd like Spaghetti bolognese, Sausage & Mash, and Fish pie.")}
            className="bg-[#DBE7F2] text-[#0C39DB] text-xs px-4 py-2 rounded-full border border-[#5D9BE5] hover:bg-[#5D9BE5] hover:text-white transition-colors"
          >
            Generate next week's plan
          </button>
        </div>
      )}
      {!isTyping && planState === 'baseline' && (
        <div className="px-4 pb-2">
          <button 
            onClick={() => handleQuickAction("I have pre-diabetes. What can we do to make this safer?")}
            className="bg-[#DBE7F2] text-[#0C39DB] text-xs px-4 py-2 rounded-full border border-[#5D9BE5] hover:bg-[#5D9BE5] hover:text-white transition-colors"
          >
            Optimize for pre-diabetes
          </button>
        </div>
      )}
      {!isTyping && planState === 'optimised' && (
        <div className="px-4 pb-2">
          <button 
            onClick={() => handleQuickAction("This looks great. Generate shopping list.")}
            className="bg-[#DBE7F2] text-[#0C39DB] text-xs px-4 py-2 rounded-full border border-[#5D9BE5] hover:bg-[#5D9BE5] hover:text-white transition-colors"
          >
            Generate shopping list
          </button>
        </div>
      )}

      {/* Input Area */}
      <div className="bg-white p-4 pb-8 border-t border-[#F0EFEF]">
        <div className="flex items-center bg-[#F0EFEF] rounded-full px-4 py-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type a message..."
            className="flex-1 bg-transparent outline-none text-[#223788] text-sm"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="ml-2 text-[#0C39DB] disabled:text-[#A0A0A0] transition-colors"
          >
            <Send size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}