
import React, { useState, useCallback } from 'react';
import CameraView from './components/CameraView';
import InfoOverlay from './components/InfoOverlay';
import { geminiService } from './services/geminiService';
import { AppState, LandmarkDetails } from './types';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.IDLE);
  const [details, setDetails] = useState<LandmarkDetails | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isNarrating, setIsNarrating] = useState(false);

  const handleCapture = useCallback(async (base64: string) => {
    setState(AppState.SCANNING);
    setErrorMessage(null);
    
    try {
      // 1. Recognize landmark (Fast)
      const name = await geminiService.recognizeLandmark(base64);
      
      if (name === 'Unknown Landmark') {
        setErrorMessage("No landmark detected. Try again from a different angle.");
        setState(AppState.ERROR);
        return;
      }

      setState(AppState.FETCHING_DETAILS);

      // 2. Fetch deep history and facts (Search Grounding)
      const landmarkInfo = await geminiService.getLandmarkDetails(name);
      setDetails(landmarkInfo);
      setState(AppState.DISPLAYING);
      
    } catch (err) {
      console.error(err);
      setErrorMessage("Analysis failed. Please check your connection.");
      setState(AppState.ERROR);
    }
  }, []);

  const startNarration = async () => {
    if (!details || isNarrating) return;
    setIsNarrating(true);
    try {
      await geminiService.speak(`${details.name}. ${details.description}. ${details.history}`);
    } finally {
      setIsNarrating(false);
    }
  };

  const reset = () => {
    setState(AppState.IDLE);
    setDetails(null);
    setErrorMessage(null);
    setIsNarrating(false);
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden flex flex-col">
      {/* Header */}
      <header className="absolute top-0 inset-x-0 z-10 p-6 flex justify-between items-center bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/50">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
          </div>
          <h1 className="text-xl font-bold tracking-tight">CityGuide <span className="text-blue-500">AR</span></h1>
        </div>
        
        {state !== AppState.IDLE && (
          <button 
            onClick={reset}
            className="glass px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white/20 transition-all"
          >
            Reset
          </button>
        )}
      </header>

      {/* Main Viewport */}
      <main className="flex-1 relative">
        <CameraView 
          onCapture={handleCapture} 
          isScanning={state === AppState.SCANNING || state === AppState.FETCHING_DETAILS} 
        />

        {/* Status Messages */}
        {state === AppState.SCANNING && (
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex flex-col items-center">
             <div className="glass px-6 py-3 rounded-full text-sm font-medium animate-pulse flex items-center space-x-3">
               <div className="w-2 h-2 bg-blue-400 rounded-full animate-ping"></div>
               <span>Identifying Architecture...</span>
             </div>
          </div>
        )}

        {state === AppState.FETCHING_DETAILS && (
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex flex-col items-center">
             <div className="glass px-6 py-3 rounded-full text-sm font-medium flex items-center space-x-3">
               <svg className="animate-spin h-4 w-4 text-blue-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                 <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                 <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
               </svg>
               <span>Analyzing Historical Data...</span>
             </div>
          </div>
        )}

        {state === AppState.ERROR && (
          <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 glass p-6 rounded-2xl text-center">
            <p className="text-red-400 mb-4">{errorMessage}</p>
            <button onClick={reset} className="bg-white/10 px-6 py-2 rounded-full font-bold">Try Again</button>
          </div>
        )}

        {/* Data Overlay */}
        {state === AppState.DISPLAYING && details && (
          <InfoOverlay 
            details={details} 
            onClose={reset} 
            onNarrate={startNarration}
            isNarrating={isNarrating}
          />
        )}
      </main>

      {/* Footer Info (Idle only) */}
      {state === AppState.IDLE && (
        <div className="p-6 pb-24 text-center">
          <p className="text-white/40 text-xs font-medium uppercase tracking-[0.2em]">Point camera at a landmark to begin</p>
        </div>
      )}
    </div>
  );
};

export default App;
