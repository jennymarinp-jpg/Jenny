import React, { useState, useEffect, useCallback } from 'react';
import { ScenarioData, RiskType, Risk } from '../types';
import { generateScenario } from '../services/geminiService';
import Loader from './Loader';
import RiskModal from './RiskModal';
import { CheckCircleIcon, ExclamationIcon } from './icons/Icons';

interface GameScreenProps {
  riskType: RiskType;
  onGameFinish: (score: number, scenario: ScenarioData) => void;
  initialScenario: ScenarioData | null;
  initialScore: number;
  initialFoundRiskIds: number[];
  onGameUpdate: (update: { scenario: ScenarioData; score: number; foundRiskIds: number[] }) => void;
}

const GameScreen: React.FC<GameScreenProps> = ({ 
  riskType, 
  onGameFinish, 
  initialScenario, 
  initialScore, 
  initialFoundRiskIds, 
  onGameUpdate 
}) => {
  const [scenario, setScenario] = useState<ScenarioData | null>(initialScenario);
  const [loading, setLoading] = useState<boolean>(!initialScenario);
  const [error, setError] = useState<string | null>(null);
  const [activeRisk, setActiveRisk] = useState<Risk | null>(null);
  const [foundRiskIds, setFoundRiskIds] = useState<number[]>(initialFoundRiskIds);
  const [score, setScore] = useState<number>(initialScore);

  useEffect(() => {
    const fetchScenario = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await generateScenario(riskType);
        if (data) {
          setScenario(data);
        } else {
          setError('No se pudo generar el escenario. Por favor, intenta de nuevo.');
        }
      } catch (err) {
        setError('Ocurrió un error al contactar la IA. Por favor, intenta de nuevo.');
      } finally {
        setLoading(false);
      }
    };

    if (!initialScenario) {
        fetchScenario();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [riskType, initialScenario]);

  useEffect(() => {
    if (scenario) {
      onGameUpdate({ scenario, score, foundRiskIds });
    }
  }, [scenario, score, foundRiskIds, onGameUpdate]);

  const handleHotspotClick = useCallback((risk: Risk) => {
    if (!foundRiskIds.includes(risk.id)) {
      setActiveRisk(risk);
    }
  }, [foundRiskIds]);

  const handleAnswer = useCallback((isCorrect: boolean) => {
    if (activeRisk) {
      if (isCorrect) {
        setScore(prevScore => prevScore + 1);
      }
      setFoundRiskIds(prevIds => [...prevIds, activeRisk.id]);
    }
  }, [activeRisk]);

  const handleCloseModal = useCallback(() => {
    setActiveRisk(null);
  }, []);

  useEffect(() => {
    if (scenario && foundRiskIds.length > 0 && foundRiskIds.length === scenario.risks.length) {
      setTimeout(() => {
        onGameFinish(score, scenario);
      }, 1500);
    }
  }, [foundRiskIds, scenario, onGameFinish, score]);

  if (loading) {
    return <Loader message="Generando escenario con IA..." />;
  }

  if (error) {
    return <div className="text-center text-red-400 text-xl">{error}</div>;
  }

  if (!scenario) {
    return <div className="text-center text-xl">No hay escenario para mostrar.</div>;
  }

  return (
    <div className="w-full animate-fade-in">
      <div className="bg-slate-800 p-4 rounded-lg mb-4 flex justify-between items-center border border-slate-700">
        <div>
          <h2 className="text-2xl font-bold text-cyan-400">{scenario.scenarioTitle}</h2>
          <p className="text-slate-400">Encuentra los {scenario.risks.length} riesgos ocultos.</p>
        </div>
        <div className="text-right">
            <p className="text-lg font-semibold text-slate-300">Puntaje</p>
            <p className="text-3xl font-bold text-green-400">{score} / {scenario.risks.length}</p>
        </div>
      </div>
      <div className="relative w-full aspect-[4/3] bg-slate-700 rounded-lg overflow-hidden shadow-lg border border-slate-600">
        <img src={scenario.backgroundImageUrl} alt="Escenario de riesgo" className="w-full h-full object-cover" />
        {scenario.risks.map(risk => {
          const isFound = foundRiskIds.includes(risk.id);
          return (
            <button
              key={risk.id}
              style={{ top: risk.position.top, left: risk.position.left }}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 group"
              onClick={() => handleHotspotClick(risk)}
              disabled={isFound}
              aria-label={`Identificar riesgo: ${risk.name}`}
            >
              {isFound ? (
                <CheckCircleIcon className="w-12 h-12 text-green-400 animate-pulse" />
              ) : (
                 <div className="w-10 h-10 rounded-full bg-red-500/50 backdrop-blur-sm border-2 border-white/80 animate-pulse flex items-center justify-center group-hover:bg-red-500/80">
                   <ExclamationIcon className="w-6 h-6 text-white" />
                 </div>
              )}
               <span className="absolute -bottom-7 w-max bg-slate-900/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">{risk.name}</span>
            </button>
          );
        })}
      </div>
      {activeRisk && (
        <RiskModal risk={activeRisk} onAnswer={handleAnswer} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default GameScreen;
