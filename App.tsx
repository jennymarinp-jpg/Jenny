
import React, { useState, useCallback } from 'react';
import { GameState, ScenarioData, RiskType } from './types';
import HomeScreen from './components/HomeScreen';
import ScenarioSelectionScreen from './components/ScenarioSelectionScreen';
import GameScreen from './components/GameScreen';
import SummaryScreen from './components/SummaryScreen';
import { RISK_TYPES } from './constants';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.Home);
  const [score, setScore] = useState<number>(0);
  const [selectedRiskType, setSelectedRiskType] = useState<RiskType | null>(null);
  const [totalRisks, setTotalRisks] = useState(0);

  const handleStartGame = useCallback(() => {
    setGameState(GameState.Selection);
    setScore(0);
    setTotalRisks(0);
  }, []);

  const handleSelectScenario = useCallback((riskType: RiskType) => {
    setSelectedRiskType(riskType);
    setGameState(GameState.Playing);
  }, []);
  
  const handleGameFinish = useCallback((finalScore: number, scenario: ScenarioData) => {
    setScore(finalScore);
    setTotalRisks(scenario.risks.length);
    setGameState(GameState.Summary);
  }, []);
  
  const handlePlayAgain = useCallback(() => {
    setGameState(GameState.Selection);
    setScore(0);
    setTotalRisks(0);
  }, []);

  const handleGoHome = useCallback(() => {
    setGameState(GameState.Home);
    setScore(0);
    setTotalRisks(0);
  }, []);


  const renderContent = () => {
    switch (gameState) {
      case GameState.Home:
        return <HomeScreen onStart={handleStartGame} />;
      case GameState.Selection:
        return <ScenarioSelectionScreen riskTypes={RISK_TYPES} onSelect={handleSelectScenario} />;
      case GameState.Playing:
        if (selectedRiskType) {
          return <GameScreen riskType={selectedRiskType} onGameFinish={handleGameFinish} />;
        }
        // Fallback in case state is inconsistent
        return <HomeScreen onStart={handleStartGame} />;
      case GameState.Summary:
        return <SummaryScreen score={score} totalQuestions={totalRisks} onPlayAgain={handlePlayAgain} onGoHome={handleGoHome} />;
      default:
        return <HomeScreen onStart={handleStartGame} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-5xl mx-auto">
        {renderContent()}
      </div>
    </div>
  );
};

export default App;
