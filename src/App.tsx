import Controls from './components/Controls';
import Visualization from './components/Visualization';
import { useStore } from './store';
import { Play } from 'lucide-react';

export default function App() {
  const { fight, gameState } = useStore();

  return (
    <main className="relative flex flex-col lg:flex-row h-screen w-screen bg-black font-mono overflow-hidden">
      <div className="absolute top-4 right-4 z-20">
        <button 
          onClick={fight}
          disabled={gameState !== 'idle'}
          className="bg-green-500 hover:bg-green-400 text-black font-bold py-3 px-4 rounded-full flex items-center disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-110"
        >
          <Play className="w-6 h-6" />
          <span className="ml-2">ENGAGE</span>
        </button>
      </div>
      <div className="flex-grow flex items-center justify-center p-4 lg:p-8 relative">
        <Visualization />
      </div>
      <div className="w-full lg:w-[450px] bg-stone-900/50 backdrop-blur-sm border-l border-green-500/20 p-4 lg:p-6 overflow-y-auto">
        <Controls />
      </div>
    </main>
  );
}
