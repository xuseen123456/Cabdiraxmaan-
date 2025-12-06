import React, { useState } from 'react';
import { BrandStrategy, GeneratedImages, ImageSize } from './types';
import { generateBrandStrategy, generateBrandImage, initChat } from './services/geminiService';
import InputForm from './components/InputForm';
import BrandDashboard from './components/BrandDashboard';
import ChatBot from './components/ChatBot';
import { Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [strategy, setStrategy] = useState<BrandStrategy | null>(null);
  const [images, setImages] = useState<GeneratedImages>({});
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState<string>('');

  const handleGenerate = async (mission: string, size: ImageSize) => {
    setIsLoading(true);
    setStrategy(null);
    setImages({});
    
    try {
      // 1. Generate Strategy (Text)
      setLoadingStep("Analyzing mission and crafting strategy...");
      const strat = await generateBrandStrategy(mission);
      setStrategy(strat);
      initChat(strat); // Initialize chat with context

      // 2. Generate Primary Logo
      setLoadingStep("Designing primary logo...");
      const primaryUrl = await generateBrandImage(strat.logoPrompt, size);
      setImages(prev => ({ ...prev, primaryLogo: primaryUrl }));

      // 3. Generate Secondary Mark (Parallel-ish in UI update, but sequential for API safety)
      setLoadingStep("Creating secondary marks...");
      const secondaryUrl = await generateBrandImage(strat.secondaryMarkPrompt, size);
      setImages(prev => ({ ...prev, secondaryMark: secondaryUrl }));

    } catch (error) {
      console.error("Failed to generate brand:", error);
      alert("Something went wrong while generating your brand. Please check your API key and try again.");
    } finally {
      setIsLoading(false);
      setLoadingStep('');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-indigo-100 selection:text-indigo-800">
      
      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
                <Sparkles className="text-white h-5 w-5" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900">BrandAlchemist</span>
          </div>
          {strategy && (
             <button 
                onClick={() => { setStrategy(null); setImages({}); }}
                className="text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors"
             >
                New Brand
             </button>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!strategy ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <InputForm onSubmit={handleGenerate} isLoading={isLoading} />
            
            {/* Loading Indicator */}
            {isLoading && (
              <div className="mt-8 text-center animate-pulse">
                <p className="text-indigo-600 font-medium text-lg">{loadingStep}</p>
                <p className="text-slate-400 text-sm mt-1">This might take a minute. Genius takes time.</p>
              </div>
            )}
          </div>
        ) : (
          <BrandDashboard strategy={strategy} images={images} />
        )}
      </main>

      {/* Chat Widget */}
      <ChatBot isVisible={true} hasContext={!!strategy} />

    </div>
  );
};

export default App;