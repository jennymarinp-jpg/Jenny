
import React, { useState } from 'react';
import { Risk } from '../types';
import { CheckIcon, XIcon, ShieldExclamationIcon } from './icons/Icons';

interface RiskModalProps {
  risk: Risk;
  onAnswer: (isCorrect: boolean) => void;
  onClose: () => void;
}

const RiskModal: React.FC<RiskModalProps> = ({ risk, onAnswer, onClose }) => {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);

  const handleAnswerClick = (index: number) => {
    if (isAnswered) return;
    setSelectedAnswer(index);
    setIsAnswered(true);
    const isCorrect = index === risk.question.correctAnswerIndex;
    onAnswer(isCorrect);
  };

  const getButtonClass = (index: number) => {
    if (!isAnswered) {
      return 'bg-slate-700 hover:bg-slate-600';
    }
    if (index === risk.question.correctAnswerIndex) {
      return 'bg-green-500/80 border-green-400';
    }
    if (index === selectedAnswer && index !== risk.question.correctAnswerIndex) {
      return 'bg-red-500/80 border-red-400';
    }
    return 'bg-slate-700 opacity-50';
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
      <div className="bg-slate-800 rounded-lg shadow-2xl w-full max-w-2xl border border-slate-700 max-h-[90vh] overflow-y-auto">
        <div className="p-8">
            <div className="flex items-start mb-4">
              <div className="p-3 bg-red-500/20 rounded-full mr-4">
                 <ShieldExclamationIcon className="w-8 h-8 text-red-400" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-red-400">{risk.name}</h2>
                <p className="text-slate-300 mt-2">{risk.description}</p>
              </div>
            </div>
          
            <div className="my-6 p-4 bg-slate-900/50 rounded-lg">
                <h3 className="font-bold text-lg text-green-400 mb-2">Medida de Prevención</h3>
                <p className="text-slate-300">{risk.prevention}</p>
            </div>

            <div>
                <h3 className="font-bold text-lg text-cyan-400 mb-4">¡Pon a prueba tu conocimiento!</h3>
                <p className="text-slate-300 mb-4">{risk.question.text}</p>
                <div className="space-y-3">
                    {risk.question.options.map((option, index) => (
                        <button
                            key={index}
                            onClick={() => handleAnswerClick(index)}
                            disabled={isAnswered}
                            className={`w-full text-left p-4 rounded-lg border border-transparent transition-colors duration-200 flex items-center justify-between ${getButtonClass(index)}`}
                        >
                            <span>{option}</span>
                            {isAnswered && index === risk.question.correctAnswerIndex && <CheckIcon className="w-6 h-6 text-white" />}
                            {isAnswered && index === selectedAnswer && index !== risk.question.correctAnswerIndex && <XIcon className="w-6 h-6 text-white" />}
                        </button>
                    ))}
                </div>
            </div>

            {isAnswered && (
                <div className="text-center mt-6">
                    <button
                        onClick={onClose}
                        className="px-6 py-2 bg-cyan-600 text-white font-bold rounded-lg hover:bg-cyan-500 transition-colors"
                    >
                        Continuar
                    </button>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default RiskModal;
