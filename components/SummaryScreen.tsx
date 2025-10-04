
import React from 'react';
import { TrophyIcon } from './icons/Icons';

interface SummaryScreenProps {
  score: number;
  totalQuestions: number;
  onPlayAgain: () => void;
  onGoHome: () => void;
}

const SummaryScreen: React.FC<SummaryScreenProps> = ({ score, totalQuestions, onPlayAgain, onGoHome }) => {
  const percentage = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;
  const getFeedback = () => {
    if (percentage === 100) {
      return "¡Excelente trabajo, agente! Has demostrado un conocimiento impecable de las normas de seguridad.";
    } else if (percentage >= 70) {
      return "¡Buen trabajo! Estás en el camino correcto para ser un experto en seguridad laboral.";
    } else {
      return "¡Sigue practicando! Cada riesgo que aprendes a identificar nos acerca a un entorno más seguro.";
    }
  };

  return (
    <div className="text-center p-8 rounded-lg bg-slate-800/50 backdrop-blur-sm border border-slate-700 shadow-2xl animate-fade-in">
        <TrophyIcon className="w-24 h-24 text-yellow-400 mx-auto mb-6" />
        <h1 className="text-5xl font-bold mb-4 text-slate-100">
            Misión Completada
        </h1>
        <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-8">
            {getFeedback()}
        </p>
        <div className="bg-slate-900/50 p-6 rounded-lg inline-block mb-8">
            <p className="text-lg text-slate-400">Tu Puntuación Final</p>
            <p className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-300">
                {score} <span className="text-4xl text-slate-400">/ {totalQuestions}</span>
            </p>
        </div>
        <div className="flex justify-center gap-4">
            <button
                onClick={onPlayAgain}
                className="px-6 py-3 bg-cyan-500 text-slate-900 font-bold text-lg rounded-lg hover:bg-cyan-400 focus:outline-none focus:ring-4 focus:ring-cyan-300/50 transform hover:scale-105 transition-all duration-300"
            >
                Jugar de Nuevo
            </button>
             <button
                onClick={onGoHome}
                className="px-6 py-3 bg-slate-700 text-white font-bold text-lg rounded-lg hover:bg-slate-600 focus:outline-none focus:ring-4 focus:ring-slate-500/50 transform hover:scale-105 transition-all duration-300"
            >
                Pantalla de Inicio
            </button>
        </div>
    </div>
  );
};

export default SummaryScreen;
