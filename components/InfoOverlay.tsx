
import React from 'react';
import { LandmarkDetails } from '../types';

interface InfoOverlayProps {
  details: LandmarkDetails;
  onClose: () => void;
  onNarrate: () => void;
  isNarrating: boolean;
}

const InfoOverlay: React.FC<InfoOverlayProps> = ({ details, onClose, onNarrate, isNarrating }) => {
  return (
    <div className="absolute inset-x-4 bottom-4 top-20 flex flex-col pointer-events-none">
      <div className="flex-1"></div>
      
      <div className="glass p-6 rounded-3xl pointer-events-auto max-h-[70%] overflow-y-auto custom-scrollbar shadow-2xl animate-in slide-in-from-bottom duration-500">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-3xl font-bold text-white mb-1">{details.name}</h2>
            <div className="flex items-center space-x-2 text-blue-400 text-xs font-semibold tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
              <span>Live Analysis Active</span>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full text-white/60 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <p className="text-white/80 text-sm leading-relaxed mb-6 italic">
          {details.description}
        </p>

        <div className="space-y-6">
          <section>
            <h3 className="text-sm font-bold text-blue-400 uppercase tracking-widest mb-2 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Historical Timeline
            </h3>
            <p className="text-white/90 text-sm leading-relaxed bg-white/5 p-4 rounded-xl">
              {details.history}
            </p>
          </section>

          <section>
            <h3 className="text-sm font-bold text-blue-400 uppercase tracking-widest mb-2 flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Quick Facts
            </h3>
            <ul className="space-y-2">
              {details.facts.map((fact, i) => (
                <li key={i} className="text-sm text-white/80 flex items-start">
                  <span className="text-blue-500 mr-2">•</span>
                  {fact}
                </li>
              ))}
            </ul>
          </section>

          {details.groundingSources.length > 0 && (
            <section>
              <h3 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-2">Sources</h3>
              <div className="flex flex-wrap gap-2">
                {details.groundingSources.map((source, i) => (
                  <a 
                    key={i} 
                    href={source.uri} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-[10px] bg-white/5 hover:bg-white/10 border border-white/10 px-2 py-1 rounded text-white/50 transition-colors"
                  >
                    {source.title}
                  </a>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="mt-8 flex space-x-4">
          <button
            onClick={onNarrate}
            disabled={isNarrating}
            className={`flex-1 flex items-center justify-center space-x-2 py-4 rounded-2xl font-bold transition-all ${
              isNarrating 
                ? 'bg-blue-600 cursor-not-allowed opacity-80' 
                : 'bg-blue-500 hover:bg-blue-400 active:scale-[0.98]'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${isNarrating ? 'animate-bounce' : ''}`} viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.983 5.983 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.984 3.984 0 00-1.172-2.828a1 1 0 010-1.415z" clipRule="evenodd" />
            </svg>
            <span>{isNarrating ? 'Narrating Tour...' : 'Audio Tour'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default InfoOverlay;
