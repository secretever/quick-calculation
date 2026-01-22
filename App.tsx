
import React, { useState } from 'react';
import { AdditionVisualizer } from './components/AdditionVisualizer';
import { SubtractionVisualizer } from './components/SubtractionVisualizer';
import { LessonType } from './types';
import { BookOpen, Sparkles, ChevronRight, Calculator } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<LessonType>(LessonType.ADDITION);

  return (
    <div className="min-h-screen flex flex-col items-center p-4 md:p-8">
      {/* Header */}
      <header className="w-full max-w-4xl bg-white rounded-3xl shadow-xl p-6 mb-8 border-4 border-yellow-400">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-yellow-400 p-3 rounded-2xl shadow-inner">
              <Sparkles className="text-white w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl font-kids text-blue-600">巧算大冒险</h1>
              <p className="text-gray-500 font-medium">二年级数学 · 凑整法</p>
            </div>
          </div>
          
          <nav className="flex bg-blue-50 p-1 rounded-2xl">
            <button 
              onClick={() => setActiveTab(LessonType.ADDITION)}
              className={`px-6 py-2 rounded-xl transition-all font-kids ${activeTab === LessonType.ADDITION ? 'bg-blue-500 text-white shadow-lg' : 'text-blue-600 hover:bg-blue-100'}`}
            >
              加法巧算
            </button>
            <button 
              onClick={() => setActiveTab(LessonType.SUBTRACTION)}
              className={`px-6 py-2 rounded-xl transition-all font-kids ${activeTab === LessonType.SUBTRACTION ? 'bg-orange-500 text-white shadow-lg' : 'text-orange-600 hover:bg-orange-100'}`}
            >
              减法巧算
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="w-full max-w-4xl flex-grow flex flex-col">
        {activeTab === LessonType.ADDITION ? (
          <AdditionVisualizer />
        ) : (
          <SubtractionVisualizer />
        )}
      </main>

      {/* Footer / Concepts */}
      <section className="w-full max-w-4xl mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-green-100 p-6 rounded-3xl border-2 border-green-300">
          <h3 className="text-xl font-kids text-green-700 mb-2 flex items-center gap-2">
            <BookOpen className="w-5 h-5" /> 核心概念
          </h3>
          <ul className="space-y-2 text-green-800 font-medium">
            <li className="flex items-center gap-2">
              <ChevronRight className="w-4 h-4 text-green-500" />
              加数 + 加数 = 和
            </li>
            <li className="flex items-center gap-2">
              <ChevronRight className="w-4 h-4 text-green-500" />
              被减数 - 减数 = 差
            </li>
          </ul>
        </div>
        <div className="bg-pink-100 p-6 rounded-3xl border-2 border-pink-300">
          <h3 className="text-xl font-kids text-pink-700 mb-2 flex items-center gap-2">
            <Calculator className="w-5 h-5" /> 巧算秘籍
          </h3>
          <p className="text-pink-800 leading-relaxed font-medium">
            {activeTab === LessonType.ADDITION 
              ? "加法中：一个加数加几，另一个加数就减几，和保持不变！" 
              : "减法中：被减数和减数同时加几或同时减几，差保持不变！"}
          </p>
        </div>
      </section>
    </div>
  );
};

export default App;
