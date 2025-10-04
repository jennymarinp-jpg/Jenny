
import React from 'react';
import { RiskType } from '../types';

interface ScenarioSelectionScreenProps {
  riskTypes: RiskType[];
  onSelect: (riskType: RiskType) => void;
}

const ScenarioSelectionScreen: React.FC<ScenarioSelectionScreenProps> = ({ riskTypes, onSelect }) => {
  return (
    <div className="animate-fade-in">
      <h2 className="text-4xl font-bold text-center mb-2 text-slate-100">Selecciona tu Módulo de Entrenamiento</h2>
      <p className="text-lg text-slate-400 text-center mb-10">Cada escenario se enfoca en un tipo de riesgo específico. ¡Domínalos todos!</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {riskTypes.map((risk) => {
          const Icon = risk.icon;
          return (
            <div
              key={risk.id}
              onClick={() => onSelect(risk)}
              className="group bg-slate-800 p-8 rounded-xl border border-slate-700 cursor-pointer transition-all duration-300 ease-in-out hover:border-cyan-500 hover:shadow-2xl hover:shadow-cyan-500/10 hover:-translate-y-2"
            >
              <Icon className="w-16 h-16 text-cyan-400 mb-4 transition-transform duration-300 group-hover:scale-110" />
              <h3 className="text-2xl font-bold text-slate-100 mb-2">{risk.title}</h3>
              <p className="text-slate-400">{risk.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ScenarioSelectionScreen;
