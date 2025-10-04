import React, { useState, useCallback, useEffect, useRef } from 'react';
import { GameState, ScenarioData, RiskType, SavedProgress, RiskCategory } from './types';
import HomeScreen from './components/HomeScreen';
import ScenarioSelectionScreen from './components/ScenarioSelectionScreen';
import GameScreen from './components/GameScreen';
import SummaryScreen from './components/SummaryScreen';
import { RISK_TYPES } from './constants';
import { SpeakerWaveIcon, SpeakerXMarkIcon } from './components/icons/Icons';

const STORAGE_KEY = 'safetyMissionProgress';

const saveProgress = (progress: SavedProgress): void => {
  try {
    const data = JSON.stringify(progress);
    localStorage.setItem(STORAGE_KEY, data);
  } catch (error) {
    console.error("Failed to save progress:", error);
  }
};

const loadProgress = (): SavedProgress | null => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) as SavedProgress : null;
  } catch (error) {
    console.error("Failed to load progress:", error);
    return null;
  }
};

const clearProgress = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Failed to clear progress:", error);
  }
};

const getInitialState = () => {
  const saved = loadProgress();
  if (saved && saved.gameState === GameState.Playing && saved.selectedRiskTypeId) {
    const riskType = RISK_TYPES.find(rt => rt.id === saved.selectedRiskTypeId);
    if (riskType) {
      return { ...saved, selectedRiskType: riskType };
    }
  }
  return null;
};

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(() => getInitialState()?.gameState || GameState.Home);
  const [score, setScore] = useState<number>(() => getInitialState()?.score || 0);
  const [selectedRiskType, setSelectedRiskType] = useState<RiskType | null>(() => getInitialState()?.selectedRiskType || null);
  const [totalRisks, setTotalRisks] = useState(0);
  const [scenarioData, setScenarioData] = useState<ScenarioData | null>(() => getInitialState()?.scenario || null);
  const [foundRiskIds, setFoundRiskIds] = useState<number[]>(() => getInitialState()?.foundRiskIds || []);

  const [hasSavedGame, setHasSavedGame] = useState(!!getInitialState());
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (gameState === GameState.Playing && selectedRiskType) {
      saveProgress({
        gameState,
        selectedRiskTypeId: selectedRiskType.id,
        scenario: scenarioData,
        score,
        foundRiskIds,
      });
      setHasSavedGame(true);
    } else {
      clearProgress();
      setHasSavedGame(false);
    }
  }, [gameState, selectedRiskType, scenarioData, score, foundRiskIds]);
  
  useEffect(() => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.play().catch(e => console.error("Audio play failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isMusicPlaying]);

  const resetGameState = (newGameState: GameState) => {
    setScore(0);
    setTotalRisks(0);
    setSelectedRiskType(null);
    setScenarioData(null);
    setFoundRiskIds([]);
    setGameState(newGameState);
    clearProgress();
    setHasSavedGame(false);
  };

  const handleStartGame = useCallback(() => {
    resetGameState(GameState.Selection);
  }, []);

  const handleContinueGame = useCallback(() => {
    const saved = getInitialState();
    if (saved) {
      setGameState(saved.gameState);
      setScore(saved.score);
      setSelectedRiskType(saved.selectedRiskType);
      setScenarioData(saved.scenario);
      setFoundRiskIds(saved.foundRiskIds);
    }
  }, []);

  const handleSelectScenario = useCallback((riskType: RiskType) => {
    setSelectedRiskType(riskType);
    setScore(0);
    setFoundRiskIds([]);
    setScenarioData(null);
    setGameState(GameState.Playing);
  }, []);

  const handleGameUpdate = useCallback((update: { scenario: ScenarioData; score: number; foundRiskIds: number[] }) => {
    setScenarioData(update.scenario);
    setScore(update.score);
    setFoundRiskIds(update.foundRiskIds);
  }, []);
  
  const handleGameFinish = useCallback((finalScore: number, scenario: ScenarioData) => {
    setScore(finalScore);
    setTotalRisks(scenario.risks.length);
    setGameState(GameState.Summary);
    clearProgress();
    setHasSavedGame(false);
  }, []);
  
  const handlePlayAgain = useCallback(() => {
    resetGameState(GameState.Selection);
  }, []);

  const handleGoHome = useCallback(() => {
    resetGameState(GameState.Home);
  }, []);

  const toggleMusic = () => {
    setIsMusicPlaying(!isMusicPlaying);
  };

  const renderContent = () => {
    switch (gameState) {
      case GameState.Home:
        return <HomeScreen onStart={handleStartGame} onContinue={handleContinueGame} hasSavedGame={hasSavedGame} />;
      case GameState.Selection:
        return <ScenarioSelectionScreen riskTypes={RISK_TYPES} onSelect={handleSelectScenario} />;
      case GameState.Playing:
        if (selectedRiskType) {
          return (
            <GameScreen
              riskType={selectedRiskType}
              onGameFinish={handleGameFinish}
              initialScenario={scenarioData}
              initialScore={score}
              initialFoundRiskIds={foundRiskIds}
              onGameUpdate={handleGameUpdate}
            />
          );
        }
        return <HomeScreen onStart={handleStartGame} onContinue={handleContinueGame} hasSavedGame={hasSavedGame} />;
      case GameState.Summary:
        return <SummaryScreen score={score} totalQuestions={totalRisks} onPlayAgain={handlePlayAgain} onGoHome={handleGoHome} />;
      default:
        return <HomeScreen onStart={handleStartGame} onContinue={handleContinueGame} hasSavedGame={hasSavedGame} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-4">
      <audio
        ref={audioRef}
        src="https://www.chosic.com/wp-content/uploads/2021/07/The-Road-Home.mp3"
        loop
        preload="auto"
      />
      <button
        onClick={toggleMusic}
        className="fixed top-4 right-4 z-[100] p-2 bg-slate-800/50 rounded-full text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
        aria-label={isMusicPlaying ? "Mute music" : "Unmute music"}
      >
        {isMusicPlaying ? <SpeakerWaveIcon className="w-6 h-6" /> : <SpeakerXMarkIcon className="w-6 h-6" />}
      </button>
      <div className="w-full max-w-5xl mx-auto">
        {renderContent()}
      </div>
    </div>
  );
};

export default App;
