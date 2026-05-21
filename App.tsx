/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CarConfig, EnvironmentTheme, SimulationState } from './types';
import { CarCanvas } from './components/CarCanvas';
import { CustomizerSidebar } from './components/CustomizerSidebar';
import { Dashboard } from './components/Dashboard';

import { Car, RefreshCw, Layers, ShieldCheck, ChevronRight, BookOpen } from 'lucide-react';

export default function App() {
  // Default configurations
  const [config, setConfig] = useState<CarConfig>({
    bodyColor: '#e00021', // Rosso Corsa Ferrari Red
    paintFinish: 'glossy',
    wheelStyle: 'star',
    wheelSize: 1.0,
    wheelColor: '#c5c5cb',
    caliperColor: '#ffa550',
    windowTint: '#020202',
    windowOpacity: 0.72,
    neonColor: '#00ffcc',
    neonActive: true,
    spoilerType: 'hyper',
    headlightsOn: true,
    rideHeight: 0,
  });

  const [simState, setSimState] = useState<SimulationState>({
    isPlaying: false,
    speed: 0,
    targetSpeed: 0,
    gear: 1,
    rpm: 1000,
    distanceTraveled: 0,
    isManualControl: false,
  });

  const [theme, setTheme] = useState<EnvironmentTheme>('sunset-grid');

  // Interactive resetting back to flagship showroom specification
  const resetToFactorySpec = () => {
    setConfig({
      bodyColor: '#e00021',
      paintFinish: 'glossy',
      wheelStyle: 'star',
      wheelSize: 1.0,
      wheelColor: '#c5c5cb',
      caliperColor: '#ffa550',
      windowTint: '#020202',
      windowOpacity: 0.72,
      neonColor: '#00ffcc',
      neonActive: true,
      spoilerType: 'hyper',
      headlightsOn: true,
      rideHeight: 0,
    });
    setTheme('sunset-grid');
    setSimState((prev) => ({
      ...prev,
      isPlaying: false,
      speed: 0,
      targetSpeed: 0,
      gear: 1,
      rpm: 1000,
    }));
  };

  return (
    <div className="min-h-screen bg-[#07070a] text-slate-100 flex flex-col font-sans antialiasedSelection">
      {/* Modern High-End Top Bar Header */}
      <header className="border-b border-slate-800/85 bg-slate-950/60 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          
          {/* Logo with futuristic racing styling */}
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center h-10 w-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-emerald-400 p-[1px]">
              <div className="inner-glow w-full h-full bg-slate-950 rounded-xl flex items-center justify-center">
                <Car className="w-5 h-5 text-cyan-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold font-sans tracking-tight text-white">
                  Car<span className="text-cyan-400">Customizer</span>2D
                </h1>
                <span className="bg-slate-900 border border-slate-800 text-[9px] font-mono font-bold text-slate-400 px-2 py-0.5 rounded-full">
                  v3.4 ALPHA
                </span>
              </div>
              <p className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">
                SIMULADOR DE SUPERCARRO EXÓTICO E MOTOR GRÁFICO VETORIAL 2D
              </p>
            </div>
          </div>

          {/* Right Status Actions */}
          <div className="flex items-center gap-3">
            <button
              onClick={resetToFactorySpec}
              className="px-4 py-2 bg-slate-900 border border-slate-800 hover:border-slate-700/80 active:translate-y-0.5 text-xs text-slate-400 font-mono rounded-lg transition-all flex items-center gap-2 hover:text-white"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Restaurar Showroom
            </button>
            <div className="hidden md:flex items-center gap-2 bg-slate-900/60 border border-slate-800 px-3 py-1.5 rounded-lg text-xs font-mono text-slate-400">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              SISTEMA GRÁFICO ONLINE
            </div>
          </div>

        </div>
      </header>

      {/* Main Core Content Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column (Canvas and Dashboard Interface Panel) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Main Visual interactive Canvas renderbox */}
          <CarCanvas
            config={config}
            simState={simState}
            setSimState={setSimState}
            theme={theme}
          />

          {/* Interactive driving controller + speeds dashboard telemetry */}
          <Dashboard
            config={config}
            setConfig={setConfig}
            simState={simState}
            setSimState={setSimState}
          />

          {/* Computer Graphics Technical Explainer Cards */}
          <section className="bg-slate-950/60 rounded-xl p-5 border border-slate-900 space-y-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-cyan-400" /> Computação Gráfica & Especificações de Cinemática
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-3 bg-slate-900/40 border border-slate-800/50 rounded-lg space-y-1">
                <span className="text-[10px] font-mono text-slate-500 block">Transformação Radial</span>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  A rotação dos raios das rodas é recalculada em tempo real em cada quadro por matrizes trigonométricas de radianos:
                </p>
                <code className="text-[10px] font-mono text-cyan-400 bg-slate-950/80 px-1 py-0.5 rounded block text-center mt-1">
                  θ = θ₀ + (V / R) × Δt
                </code>
              </div>

              <div className="p-3 bg-slate-900/40 border border-slate-800/50 rounded-lg space-y-1">
                <span className="text-[10px] font-mono text-slate-500 block">Emissão do Escapamento</span>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  As partículas representam a combustão física. O tamanho decai exponencialmente enquanto a velocidade herda a cinemática:
                </p>
                <code className="text-[10px] font-mono text-emerald-400 bg-slate-950/80 px-1 py-0.5 rounded block text-center mt-1">
                  Vx_part = -V_carro - V_offset
                </code>
              </div>

              <div className="p-3 bg-slate-900/40 border border-slate-800/50 rounded-lg space-y-1">
                <span className="text-[10px] font-mono text-slate-500 block">Ajustes de Postura (Stance)</span>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">
                  Os limites vetoriais dinâmicos se adaptam às preferências de altura, renderizando amortecimento e caimento perfeitos:
                </p>
                <code className="text-[10px] font-mono text-purple-400 bg-slate-950/80 px-1 py-0.5 rounded block text-center mt-1">
                  Y_roda = Y_centro + altura
                </code>
              </div>
            </div>
          </section>

        </div>

        {/* Right Column (Sidebar Configuration parameters Workspace) */}
        <aside className="lg:col-span-4">
          <CustomizerSidebar
            config={config}
            setConfig={setConfig}
            theme={theme}
            setTheme={setTheme}
          />
        </aside>

      </main>

      {/* Subtle modern footer */}
      <footer className="border-t border-slate-900 bg-slate-950/80 mt-auto py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono">© 2026</span>
            <span className="font-bold text-slate-400">CarCustomizer2D</span>
            <span>• Laboratório de Protótipos Computacionais</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="#github" className="hover:text-slate-300 transition-colors">Documentação</a>
            <a href="#changelog" className="hover:text-slate-300 transition-colors">Notas da Versão</a>
            <a href="#contact" className="hover:text-slate-300 transition-colors">Licenciamentos</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
