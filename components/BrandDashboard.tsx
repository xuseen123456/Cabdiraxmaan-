import React, { useEffect } from 'react';
import { BrandStrategy, GeneratedImages } from '../types';
import { Copy, Check, Download, Type as TypeIcon, Palette as PaletteIcon } from 'lucide-react';

interface BrandDashboardProps {
  strategy: BrandStrategy;
  images: GeneratedImages;
}

const BrandDashboard: React.FC<BrandDashboardProps> = ({ strategy, images }) => {
  // Dynamically load Google Fonts
  useEffect(() => {
    const fontsToLoad = [strategy.typography.headerFont, strategy.typography.bodyFont];
    const linkId = 'dynamic-fonts';
    
    // Remove previous dynamic fonts if any
    const existingLink = document.getElementById(linkId);
    if (existingLink) {
      existingLink.remove();
    }

    const link = document.createElement('link');
    link.id = linkId;
    link.rel = 'stylesheet';
    // Replace spaces with + for URL
    const fontQuery = fontsToLoad.map(f => f.replace(/\s+/g, '+')).join('&family=');
    link.href = `https://fonts.googleapis.com/css2?family=${fontQuery}&display=swap`;
    document.head.appendChild(link);

    return () => {
      // Optional cleanup
    };
  }, [strategy]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // In a real app, trigger a toast here
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
      
      {/* Header */}
      <header className="text-center space-y-4 mb-12">
        <h1 className="text-5xl font-bold text-slate-900 tracking-tight">{strategy.brandName}</h1>
        <p className="text-xl text-slate-500 italic">"{strategy.tagline}"</p>
        <div className="flex justify-center gap-2 mt-4">
            {strategy.brandVoice.map((voice, i) => (
                <span key={i} className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-sm font-medium">
                    {voice}
                </span>
            ))}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Logos Section */}
        <section className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 col-span-1 lg:col-span-2">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <span className="bg-indigo-100 p-2 rounded-lg text-indigo-600"><PaletteIcon size={20}/></span>
                Visual Identity
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                    <div className="aspect-square bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden relative group">
                        {images.primaryLogo ? (
                            <>
                                <img src={images.primaryLogo} alt="Primary Logo" className="w-full h-full object-contain p-8" />
                                <a 
                                    href={images.primaryLogo} 
                                    download={`${strategy.brandName}-primary.png`}
                                    className="absolute bottom-4 right-4 bg-white/90 p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
                                >
                                    <Download size={20} className="text-slate-700"/>
                                </a>
                            </>
                        ) : (
                            <span className="text-slate-400">Generating Primary Logo...</span>
                        )}
                    </div>
                    <div>
                        <h4 className="font-semibold text-slate-800">Primary Mark</h4>
                        <p className="text-sm text-slate-500 mt-1">{strategy.logoPrompt}</p>
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="aspect-square bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden relative group">
                        {images.secondaryMark ? (
                            <>
                                <img src={images.secondaryMark} alt="Secondary Mark" className="w-full h-full object-contain p-12" />
                                <a 
                                    href={images.secondaryMark} 
                                    download={`${strategy.brandName}-secondary.png`}
                                    className="absolute bottom-4 right-4 bg-white/90 p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
                                >
                                    <Download size={20} className="text-slate-700"/>
                                </a>
                            </>
                        ) : (
                            <span className="text-slate-400">Generating Secondary Mark...</span>
                        )}
                    </div>
                    <div>
                        <h4 className="font-semibold text-slate-800">Secondary Mark</h4>
                        <p className="text-sm text-slate-500 mt-1">{strategy.secondaryMarkPrompt}</p>
                    </div>
                </div>
            </div>
        </section>

        {/* Color Palette */}
        <section className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
            <h3 className="text-2xl font-bold mb-6">Color Palette</h3>
            <div className="space-y-4">
                {strategy.colors.map((color, idx) => (
                    <div key={idx} className="flex items-center gap-4 group">
                        <div 
                            className="w-16 h-16 rounded-2xl shadow-sm ring-1 ring-slate-100"
                            style={{ backgroundColor: color.hex }}
                        />
                        <div className="flex-1">
                            <h4 className="font-bold text-slate-800">{color.name}</h4>
                            <p className="text-xs text-slate-500 uppercase tracking-wide">{color.usage}</p>
                        </div>
                        <button 
                            onClick={() => copyToClipboard(color.hex)}
                            className="text-slate-400 hover:text-indigo-600 opacity-0 group-hover:opacity-100 transition-all font-mono text-sm bg-slate-50 px-3 py-1 rounded-md"
                        >
                            {color.hex}
                        </button>
                    </div>
                ))}
            </div>
        </section>

        {/* Typography */}
        <section className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                 <span className="bg-emerald-100 p-2 rounded-lg text-emerald-600"><TypeIcon size={20}/></span>
                Typography
            </h3>
            
            <div className="space-y-8">
                <div className="p-6 bg-slate-50 rounded-xl border border-slate-100">
                    <p className="text-xs text-slate-400 uppercase tracking-wider mb-2 font-semibold">Header Font</p>
                    <h4 className="text-4xl text-slate-900 mb-2" style={{ fontFamily: strategy.typography.headerFont }}>
                        {strategy.typography.headerFont}
                    </h4>
                    <p className="text-slate-600 leading-relaxed" style={{ fontFamily: strategy.typography.headerFont }}>
                        The quick brown fox jumps over the lazy dog. 1234567890
                    </p>
                </div>

                <div className="p-6 bg-slate-50 rounded-xl border border-slate-100">
                    <p className="text-xs text-slate-400 uppercase tracking-wider mb-2 font-semibold">Body Font</p>
                    <h4 className="text-2xl text-slate-900 mb-2" style={{ fontFamily: strategy.typography.bodyFont }}>
                        {strategy.typography.bodyFont}
                    </h4>
                    <p className="text-slate-600 leading-relaxed" style={{ fontFamily: strategy.typography.bodyFont }}>
                        Used for paragraphs, UI elements, and long-form content. This font ensures readability while maintaining the brand's unique character defined by the mission: "{strategy.missionStatement.substring(0, 50)}..."
                    </p>
                </div>

                <div className="text-sm text-slate-500 italic bg-amber-50 p-4 rounded-lg border border-amber-100">
                    <strong>Designer Note:</strong> {strategy.typography.reasoning}
                </div>
            </div>
        </section>

      </div>
    </div>
  );
};

export default BrandDashboard;