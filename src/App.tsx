import React, { useState, useMemo } from 'react';
import { 
  Calculator, 
  FileText, 
  Zap, 
  Printer, 
  User, 
  TrendingUp, 
  ChevronRight, 
  Info,
  RefreshCcw,
  DollarSign
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PaperItem {
  type: string;
  unitPrice: number;
  quantity: number;
}

interface FixedCosts {
  energy: number;
  printing: number;
  labor: number;
}

export default function App() {
  // State for paper calculation
  const [paper, setPaper] = useState<PaperItem>({
    type: 'Papel Fotográfico 180g',
    unitPrice: 0.80,
    quantity: 10
  });

  // State for fixed costs
  const [fixedCosts, setFixedCosts] = useState<FixedCosts>({
    energy: 1.50,
    printing: 2.00,
    labor: 15.00
  });

  const [showResults, setShowResults] = useState(false);

  // Calculations
  const paperTotal = useMemo(() => paper.unitPrice * paper.quantity, [paper]);
  const fixedTotal = useMemo(() => fixedCosts.energy + fixedCosts.printing + fixedCosts.labor, [fixedCosts]);
  const totalCost = useMemo(() => paperTotal + fixedTotal, [paperTotal, fixedTotal]);

  // Price suggestions
  const suggestions = useMemo(() => {
    return [
      {
        label: 'Preço Mínimo',
        description: 'Margem de 20%',
        margin: 20,
        value: totalCost / (1 - 0.20),
        color: 'bg-emerald-50 text-emerald-700 border-emerald-200'
      },
      {
        label: 'Preço Médio',
        description: 'Margem de 30%',
        margin: 30,
        value: totalCost / (1 - 0.30),
        color: 'bg-indigo-50 text-indigo-700 border-indigo-200'
      },
      {
        label: 'Preço Premium',
        description: 'Margem de 40%',
        margin: 40,
        value: totalCost / (1 - 0.40),
        color: 'bg-amber-50 text-amber-700 border-amber-200'
      }
    ];
  }, [totalCost]);

  const handleCalculate = () => {
    setShowResults(true);
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  };

  const reset = () => {
    setShowResults(false);
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Print Only Header */}
        <div className="hidden print:block mb-8 border-b-2 border-stone-200 pb-4">
          <h1 className="text-2xl font-bold">Relatório de Precificação - Papelaria Personalizada</h1>
          <p className="text-sm text-stone-500">Gerado em: {new Date().toLocaleDateString('pt-BR')} às {new Date().toLocaleTimeString('pt-BR')}</p>
        </div>

        {/* Header */}
        <header className="mb-8 text-center print:hidden">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 text-white rounded-2xl mb-4 shadow-lg shadow-indigo-200">
            <Calculator size={32} />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-stone-900">Precifica Papelaria</h1>
          <p className="text-stone-500 mt-2">Calculadora inteligente para papelaria personalizada</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Input Section 1: Materials */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200">
            <div className="flex items-center gap-2 mb-6 text-indigo-600">
              <FileText size={20} />
              <h2 className="font-semibold text-lg uppercase tracking-wider text-xs">Materiais (Papel)</h2>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Tipo de Papel</label>
                <input 
                  type="text" 
                  value={paper.type}
                  onChange={(e) => setPaper({...paper, type: e.target.value})}
                  className="w-full px-4 py-2 rounded-xl border border-stone-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                  placeholder="Ex: Fotográfico 180g"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Valor Unitário (R$)</label>
                  <input 
                    type="number" 
                    step="0.01"
                    value={paper.unitPrice}
                    onChange={(e) => setPaper({...paper, unitPrice: parseFloat(e.target.value) || 0})}
                    className="w-full px-4 py-2 rounded-xl border border-stone-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-1">Quantidade (Folhas)</label>
                  <input 
                    type="number" 
                    value={paper.quantity}
                    onChange={(e) => setPaper({...paper, quantity: parseInt(e.target.value) || 0})}
                    className="w-full px-4 py-2 rounded-xl border border-stone-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                  />
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-stone-100 flex justify-between items-center">
                <span className="text-sm text-stone-500">Subtotal Papel:</span>
                <span className="font-mono font-bold text-indigo-600">
                  {paperTotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </span>
              </div>
            </div>
          </section>

          {/* Input Section 2: Fixed Costs */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-stone-200">
            <div className="flex items-center gap-2 mb-6 text-amber-600">
              <Zap size={20} />
              <h2 className="font-semibold text-lg uppercase tracking-wider text-xs">Custos de Produção</h2>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-stone-100 rounded-lg text-stone-500">
                  <Zap size={18} />
                </div>
                <div className="flex-1">
                  <label className="block text-xs font-medium text-stone-500 uppercase">Energia (R$)</label>
                  <input 
                    type="number" 
                    step="0.01"
                    value={fixedCosts.energy}
                    onChange={(e) => setFixedCosts({...fixedCosts, energy: parseFloat(e.target.value) || 0})}
                    className="w-full py-1 border-b border-stone-200 focus:border-indigo-500 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 bg-stone-100 rounded-lg text-stone-500">
                  <Printer size={18} />
                </div>
                <div className="flex-1">
                  <label className="block text-xs font-medium text-stone-500 uppercase">Impressão (Tinta/Toner)</label>
                  <input 
                    type="number" 
                    step="0.01"
                    value={fixedCosts.printing}
                    onChange={(e) => setFixedCosts({...fixedCosts, printing: parseFloat(e.target.value) || 0})}
                    className="w-full py-1 border-b border-stone-200 focus:border-indigo-500 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 bg-stone-100 rounded-lg text-stone-500">
                  <User size={18} />
                </div>
                <div className="flex-1">
                  <label className="block text-xs font-medium text-stone-500 uppercase">Mão de Obra (R$)</label>
                  <input 
                    type="number" 
                    step="0.01"
                    value={fixedCosts.labor}
                    onChange={(e) => setFixedCosts({...fixedCosts, labor: parseFloat(e.target.value) || 0})}
                    className="w-full py-1 border-b border-stone-200 focus:border-indigo-500 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-stone-100 flex justify-between items-center">
                <span className="text-sm text-stone-500">Subtotal Fixo:</span>
                <span className="font-mono font-bold text-amber-600">
                  {fixedTotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </span>
              </div>
            </div>
          </section>
        </div>

        {/* Action Button */}
        <div className="mt-8 flex justify-center print:hidden">
          <button 
            onClick={handleCalculate}
            className="group relative px-8 py-4 bg-indigo-600 text-white font-bold rounded-2xl shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition-all active:scale-95 flex items-center gap-2"
          >
            <Calculator size={20} />
            Calcular Preço do Kit
            <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Results Section */}
        <AnimatePresence>
          {showResults && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="mt-12 space-y-8 pb-12"
            >
              {/* Cost Summary Card */}
              <div className="bg-stone-900 text-white p-8 rounded-3xl shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                  <TrendingUp size={120} />
                </div>
                
                <div className="relative z-10">
                  <div className="flex items-center gap-2 text-stone-400 mb-2">
                    <Info size={16} />
                    <span className="text-xs uppercase tracking-widest font-semibold">Custo Total de Produção</span>
                  </div>
                  <div className="text-5xl font-bold tracking-tighter mb-6">
                    {totalCost.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-6 border-t border-stone-800">
                    <div>
                      <div className="text-stone-500 text-[10px] uppercase font-bold mb-1">Papel</div>
                      <div className="font-mono text-sm">{paperTotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</div>
                    </div>
                    <div>
                      <div className="text-stone-500 text-[10px] uppercase font-bold mb-1">Energia</div>
                      <div className="font-mono text-sm">{fixedCosts.energy.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</div>
                    </div>
                    <div>
                      <div className="text-stone-500 text-[10px] uppercase font-bold mb-1">Impressão</div>
                      <div className="font-mono text-sm">{fixedCosts.printing.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</div>
                    </div>
                    <div>
                      <div className="text-stone-500 text-[10px] uppercase font-bold mb-1">Mão de Obra</div>
                      <div className="font-mono text-sm">{fixedCosts.labor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Suggestions Grid */}
              <div>
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <DollarSign size={24} className="text-indigo-600" />
                  Sugestões de Preço de Venda
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {suggestions.map((s, i) => (
                    <motion.div 
                      key={i}
                      whileHover={{ y: -5 }}
                      className={`p-6 rounded-2xl border-2 ${s.color} transition-all shadow-sm`}
                    >
                      <div className="text-xs font-bold uppercase tracking-widest mb-1 opacity-70">{s.label}</div>
                      <div className="text-3xl font-bold mb-2 tracking-tight">
                        {s.value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                      </div>
                      <div className="text-sm mb-4 opacity-80">{s.description}</div>
                      <div className="inline-flex items-center px-3 py-1 bg-white/50 rounded-full text-xs font-bold">
                        +{s.margin}% de Margem
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
                <button 
                  onClick={() => window.print()}
                  className="flex items-center gap-2 px-6 py-2 bg-stone-800 text-white rounded-xl hover:bg-stone-700 transition-colors text-sm font-medium shadow-md print:hidden"
                >
                  <Printer size={16} />
                  Exportar / Imprimir PDF
                </button>
                <button 
                  onClick={reset}
                  className="text-stone-400 hover:text-stone-600 flex items-center gap-2 text-sm font-medium transition-colors print:hidden"
                >
                  <RefreshCcw size={14} />
                  Limpar e Recalcular
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <footer className="mt-12 text-center text-stone-400 text-xs pb-8 print:hidden">
        <p>© {new Date().getFullYear()} Precifica Papelaria • Ferramenta de Gestão</p>
      </footer>
    </div>
  );
}
