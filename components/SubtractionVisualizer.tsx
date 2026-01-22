
import React, { useState } from 'react';
import { ArrowUp, ArrowDown, Minus, Equal, RotateCcw } from 'lucide-react';

export const SubtractionVisualizer: React.FC = () => {
  const [minuend, setMinuend] = useState(82);
  const [subtrahend, setSubtrahend] = useState(67);
  const [offset, setOffset] = useState(0);

  const currentMinuend = minuend + offset;
  const currentSubtrahend = subtrahend + offset;
  const difference = minuend - subtrahend;

  const handleAdjust = (val: number) => {
    setOffset(prev => prev + val);
  };

  const reset = () => {
    setOffset(0);
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg p-8 border-4 border-orange-200 flex flex-col items-center">
      <h2 className="text-2xl font-kids text-orange-700 mb-6 bg-orange-50 px-6 py-2 rounded-full">
        减法巧算：差不变
      </h2>

      {/* Math Expression */}
      <div className="flex items-center gap-4 text-4xl font-kids mb-12 flex-wrap justify-center">
        <div className="flex flex-col items-center">
          <span className="text-orange-600">
            {currentMinuend}
          </span>
          <span className="text-xs text-gray-400 mt-1 uppercase tracking-widest">被减数</span>
        </div>
        <Minus className="text-gray-400" />
        <div className="flex flex-col items-center">
          <span className="text-blue-600">
            {currentSubtrahend}
          </span>
          <span className="text-xs text-gray-400 mt-1 uppercase tracking-widest">减数</span>
        </div>
        <Equal className="text-gray-400" />
        <div className="flex flex-col items-center">
          <span className="text-green-600 underline decoration-double underline-offset-8">
            {difference}
          </span>
          <span className="text-xs text-gray-400 mt-1 uppercase tracking-widest">差</span>
        </div>
      </div>

      {/* Visual Towers Representation */}
      <div className="w-full flex justify-around items-end h-[300px] mb-8 bg-slate-50 rounded-2xl p-6 relative overflow-hidden">
        {/* Background Grid Lines */}
        <div className="absolute inset-0 flex flex-col justify-between p-6 opacity-10 pointer-events-none">
          {[...Array(6)].map((_, i) => <div key={i} className="border-t border-black w-full" />)}
        </div>

        {/* Minuend Tower */}
        <div className="flex flex-col items-center z-10">
          <div className="font-bold text-orange-600 mb-2">{currentMinuend}</div>
          <div 
            className="bg-orange-400 w-16 rounded-t-xl transition-all duration-500 shadow-md relative"
            style={{ height: `${currentMinuend * 2}px` }}
          >
            {offset !== 0 && (
              <div className={`absolute top-0 left-0 w-full h-8 flex items-center justify-center -translate-y-full text-xs font-bold ${offset > 0 ? 'text-green-500' : 'text-red-500'}`}>
                {offset > 0 ? `+${offset}` : offset}
              </div>
            )}
          </div>
          <div className="text-xs text-gray-500 mt-2 font-kids">被减数</div>
        </div>

        {/* Difference Indicator */}
        <div 
          className="absolute border-r-2 border-l-2 border-green-400 flex items-center justify-center transition-all duration-500"
          style={{ 
            height: `${difference * 2}px`,
            bottom: `${(currentSubtrahend * 2) + 24}px`, // Adjusted for padding/labels
            left: 'calc(50% - 1px)',
            width: '20px'
          }}
        >
          <div className="bg-green-100 text-green-700 text-xs font-bold px-1 rounded -rotate-90">差 = {difference}</div>
        </div>

        {/* Subtrahend Tower */}
        <div className="flex flex-col items-center z-10">
          <div className="font-bold text-blue-600 mb-2">{currentSubtrahend}</div>
          <div 
            className="bg-blue-400 w-16 rounded-t-xl transition-all duration-500 shadow-md relative"
            style={{ height: `${currentSubtrahend * 2}px` }}
          >
             {offset !== 0 && (
              <div className={`absolute top-0 left-0 w-full h-8 flex items-center justify-center -translate-y-full text-xs font-bold ${offset > 0 ? 'text-green-500' : 'text-red-500'}`}>
                {offset > 0 ? `+${offset}` : offset}
              </div>
            )}
          </div>
          <div className="text-xs text-gray-500 mt-2 font-kids">减数</div>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex gap-4 mb-8">
        <button 
          onClick={() => handleAdjust(3)}
          className="group flex flex-col items-center p-3 bg-green-50 border-2 border-green-200 rounded-2xl hover:bg-green-100 transition-all"
        >
          <div className="flex items-center gap-1 text-green-600 font-bold mb-1">
            <ArrowUp size={16} /> 被减数+3
          </div>
          <div className="flex items-center gap-1 text-green-600 font-bold">
            <ArrowUp size={16} /> 减数+3
          </div>
        </button>

        <button 
          onClick={() => handleAdjust(-2)}
          className="group flex flex-col items-center p-3 bg-red-50 border-2 border-red-200 rounded-2xl hover:bg-red-100 transition-all"
        >
          <div className="flex items-center gap-1 text-red-600 font-bold mb-1">
            <ArrowDown size={16} /> 被减数-2
          </div>
          <div className="flex items-center gap-1 text-red-600 font-bold">
            <ArrowDown size={16} /> 减数-2
          </div>
        </button>
      </div>

      {/* Strategy Message */}
      <div className="w-full bg-blue-50 border-2 border-blue-200 p-4 rounded-2xl">
        <p className="text-center text-blue-800 font-medium">
          💡 当被减数和减数 <span className="font-bold">同加同减</span> 一个数时，中间的差距不变！
          <br />
          为了方便计算，我们想把 67 变成 70：
          <br />
          <span className="text-orange-600 font-bold">
            82 - 67 = (82 + 3) - (67 + 3) = 85 - 70 = 15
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
