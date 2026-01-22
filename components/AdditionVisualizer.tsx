
import React, { useState, useEffect } from 'react';
import { ArrowRight, Plus, Minus, RotateCcw } from 'lucide-react';

export const AdditionVisualizer: React.FC = () => {
  const [num1, setNum1] = useState(26);
  const [num2, setNum2] = useState(18);
  const [offset, setOffset] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Derive current values
  const currentNum1 = num1 - offset;
  const currentNum2 = num2 + offset;
  const sum = num1 + num2;

  const handleAdjust = (val: number) => {
    setIsAnimating(true);
    setOffset(prev => prev + val);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const reset = () => {
    setOffset(0);
    setNum1(26);
    setNum2(18);
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg p-8 border-4 border-blue-200 flex flex-col items-center">
      <h2 className="text-2xl font-kids text-blue-700 mb-6 bg-blue-50 px-6 py-2 rounded-full">
        加法巧算：和不变
      </h2>

      {/* Math Expression */}
      <div className="flex items-center gap-4 text-4xl font-kids mb-12 flex-wrap justify-center">
        <div className="flex flex-col items-center">
          <span className={`transition-all duration-500 ${isAnimating ? 'scale-110 text-blue-500' : ''}`}>
            {currentNum1}
          </span>
          <span className="text-xs text-gray-400 mt-1 uppercase tracking-widest">加数</span>
        </div>
        <Plus className="text-gray-400" />
        <div className="flex flex-col items-center">
          <span className={`transition-all duration-500 ${isAnimating ? 'scale-110 text-orange-500' : ''}`}>
            {currentNum2}
          </span>
          <span className="text-xs text-gray-400 mt-1 uppercase tracking-widest">加数</span>
        </div>
        <span className="text-gray-400">=</span>
        <div className="flex flex-col items-center">
          <span className="text-green-600 underline decoration-wavy underline-offset-8">
            {sum}
          </span>
          <span className="text-xs text-gray-400 mt-1 uppercase tracking-widest">和</span>
        </div>
      </div>

      {/* Visual Blocks Representation */}
      <div className="w-full grid grid-cols-2 gap-8 mb-12">
        <div className="flex flex-col items-center">
          <div className="text-sm text-blue-600 font-bold mb-2">加数 A ({currentNum1})</div>
          <div className="flex flex-wrap gap-1 max-w-[200px] justify-center bg-blue-50 p-4 rounded-2xl min-h-[120px] content-start">
            {Array.from({ length: currentNum1 }).map((_, i) => (
              <div 
                key={`a-${i}`} 
                className="w-4 h-4 bg-blue-400 rounded-sm shadow-sm transition-all duration-500"
              />
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            <button 
              onClick={() => handleAdjust(1)}
              className="p-2 bg-blue-100 hover:bg-blue-200 rounded-lg text-blue-700 transition-colors"
              title="把这里的1个移到右边"
            >
              <div className="flex items-center gap-1 font-bold">减1 <ArrowRight size={14} /></div>
            </button>
            <button 
              onClick={() => handleAdjust(2)}
              className="p-2 bg-blue-200 hover:bg-blue-300 rounded-lg text-blue-800 transition-colors font-bold"
            >
              减2
            </button>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <div className="text-sm text-orange-600 font-bold mb-2">加数 B ({currentNum2})</div>
          <div className="flex flex-wrap gap-1 max-w-[200px] justify-center bg-orange-50 p-4 rounded-2xl min-h-[120px] content-start">
            {Array.from({ length: currentNum2 }).map((_, i) => (
              <div 
                key={`b-${i}`} 
                className="w-4 h-4 bg-orange-400 rounded-sm shadow-sm transition-all duration-500"
              />
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            <button 
              onClick={() => handleAdjust(-2)}
              className="p-2 bg-orange-200 hover:bg-orange-300 rounded-lg text-orange-800 transition-colors font-bold"
            >
              加2
            </button>
            <button 
              onClick={() => handleAdjust(-1)}
              className="p-2 bg-orange-100 hover:bg-orange-200 rounded-lg text-orange-700 transition-colors"
            >
              <div className="flex items-center gap-1 font-bold">加1</div>
            </button>
          </div>
        </div>
      </div>

      {/* Strategy Message */}
      <div className="w-full bg-yellow-50 border-2 border-yellow-200 p-4 rounded-2xl">
        <p className="text-center text-yellow-800 font-medium">
          💡 我们的目标是把其中一个加数变成 <span className="font-bold underline">整十数</span>（比如 20, 30, 40...）。
          <br />
          当加数 A 减少 2 时，加数 B 就要增加 2。
          <br />
          <span className="text-blue-600 font-bold">
            {num1} + {num2} = ({num1} - 2) + ({num2} + 2) = 24 + 20 = 44
          </span>
        </p>
      </div>

      <button 
        onClick={reset}
        className="mt-6 flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors"
      >
        <RotateCcw size={16} /> 重置演示
      </button>
    </div>
  );
};
