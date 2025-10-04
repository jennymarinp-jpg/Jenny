import React from 'react';
import { ShieldCheckIcon } from './icons/Icons';

interface HomeScreenProps {
  onStart: () => void;
  onContinue: () => void;
  hasSavedGame: boolean;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onStart, onContinue, hasSavedGame }) => {
  return (
    <div className="text-center p-8 rounded-lg bg-slate-800/50 backdrop-blur-sm border border-slate-700 shadow-2xl animate-fade-in">
        <ShieldCheckIcon className="w-24 h-24 text-cyan-400 mx-auto mb-6" />
        <h1 className="text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-cyan-300">
            Misión Seguridad
        </h1>
        <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-8">
            ¡Bienvenido, agente! Tu misión es identificar y neutralizar los riesgos en el lugar de trabajo. ¿Estás listo para hacer de tu entorno un lugar más seguro?
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
                onClick={onStart}
                className="px-8 py-4 bg-cyan-500 text-slate-900 font-bold text-lg rounded-lg hover:bg-cyan-400 focus:outline-none focus:ring-4 focus:ring-cyan-300/50 transform hover:scale-105 transition-all duration-300 ease-in-out shadow-lg shadow-cyan-500/20"
            >
                {hasSavedGame ? 'Nueva Misión' : 'Iniciar Misión'}
            </button>
            {hasSavedGame && (
                <button
                    onClick={onContinue}
                    className="px-8 py-4 bg-slate-700 text-white font-bold text-lg rounded-lg hover:bg-slate-600 focus:outline-none focus:ring-4 focus:ring-slate-500/50 transform hover:scale-105 transition-all duration-300 ease-in-out"
                >
                    Continuar Misión
                </button>
            )}
        </div>
    </div>
  );
};

export default HomeScreen;
