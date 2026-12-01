import React, { useState } from 'react';
import { 
  BookOpen, 
  Sparkles, 
  ShoppingBag, 
  Settings, 
  CheckCircle, 
  ArrowRight, 
  Download, 
  Eye, 
  ShieldCheck, 
  Zap, 
  CreditCard, 
  Layers,
  PlusCircle,
  Trash2,
  FolderOpen
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('generator');
  const [themeInput, setThemeInput] = useState('');
  const [targetAudience, setTargetAudience] = useState('Iniciantes e Intermediários');
  const [priceInput, setPriceInput] = useState('47.00');
  const [isGenerating, setIsGenerating] = useState(false);
  
  // Link de Pagamento Padrão do Mercado Pago
  const [mpLink, setMpLink] = useState('https://link.mercadopago.com.br/ebooks1');

  // Banco de E-books Gerados (Multi-Ebook)
  const [ebooksList, setEbooksList] = useState([
    {
      id: 'demo-1',
      title: "Dominando a Produtividade com Inteligência Artificial",
      subtitle: "O guia prático para automatizar tarefas e multiplicar seus resultados em até 10x",
      author: "E-book Master Studio",
      price: "47.00",
      theme: "Produtividade com IA",
      audience: "Profissionais e Empreendedores",
      colorGradient: "from-indigo-600 to-purple-800",
      chapters: Array.from({ length: 10 }, (_, i) => ({
        id: i + 1,
        title: `Capítulo ${i + 1}: ${[
          'A Nova Era da Automação Digital',
          'Configurando seu Ecossistema de Ferramentas',
          'Engenharia de Prompts na Prática',
          'Automação de Tarefas Repetitivas',
          'Criação de Conteúdo em Larga Escala',
          'Análise de Dados e Tomada de Decisão',
          'Organização de Projetos e Fluxos de Trabalho',
          'Escrevendo e Editando Textos Densos',
          'Estudos de Caso e Aplicação Real',
          'O Roteiro Definitivo de 30 Dias'
        ][i]}`,
        pages: `Páginas ${i * 6 + 1} a ${i * 6 + 6}`,
        content: `Este é o conteúdo aprofundado do Capítulo ${i + 1} focado em Produtividade com IA. Aqui o leitor aprende técnicas detalhadas, exemplos práticos de execução e checklists para aplicar imediatamente no dia a dia.`
      }))
    }
  ]);

  // E-book Atualmente Selecionado para Leitura / Divulgação
  const [currentEbookId, setCurrentEbookId] = useState('demo-1');
  const [selectedChapterIndex, setSelectedChapterIndex] = useState(0);

  const activeEbook = ebooksList.find(b => b.id === currentEbookId) || ebooksList[0];

  // Matriz Geradora Universal por Tema
  const handleGenerateUniversalEbook = () => {
    if (!themeInput.trim()) return;
    setIsGenerating(true);

    setTimeout(() => {
      const themeClean = themeInput.trim();
      const newId = `ebook-${Date.now()}`;
      
      // Gerador dinâmico de capítulos baseados no tema inserido
      const chapterTemplates = [
        `Introdução Prática e Fundamentos de ${themeClean}`,
        `Os Maiores Erros que Você Deve Evitar em ${themeClean}`,
        `Ferramentas e Recursos Essenciais para ${themeClean}`,
        `Passo a Passo Rápido: Do Zero ao Primeiro Resultado`,
        `Estratégias Avançadas Aplicadas a ${themeClean}`,
        `Otimização de Tempo e Máxima Eficiência`,
        `Estudos de Caso e Casos Reais de Sucesso`,
        `Resolução dos Problemas Mais Comuns`,
        `Como Escalar e Manter Resultados Constantes em ${themeClean}`,
        `Plano de Ação Executável de 30 Dias`
      ];

      // Seleção aleatória de gradiente para a capa
      const gradients = [
        'from-blue-600 to-cyan-800',
        'from-emerald-600 to-teal-900',
        'from-violet-600 to-indigo-900',
        'from-rose-600 to-red-900',
        'from-amber-600 to-orange-800'
      ];
      const randomGradient = gradients[Math.floor(Math.random() * gradients.length)];

      const generatedChapters = chapterTemplates.map((titleText, idx) => ({
        id: idx + 1,
        title: `Capítulo ${idx + 1}: ${titleText}`,
        pages: `Páginas ${idx * 6 + 1} a ${idx * 6 + 6}`,
        content: `Conteúdo completo e detalhado do Capítulo ${idx + 1} sobre "${themeClean}". Este módulo abrange metodologias fundamentais, orientações passo a passo para o público (${targetAudience}), exercícios práticos e orientações claras de execução.`
      }));

      const newEbook = {
        id: newId,
        title: `O Guia Definitivo de ${themeClean}`,
        subtitle: `Tudo o que você precisa saber para dominar ${themeClean} de forma simples, rápida e 100% prática.`,
        author: "E-book Master Studio",
        price: priceInput || "47.00",
        theme: themeClean,
        audience: targetAudience,
        colorGradient: randomGradient,
        chapters: generatedChapters
      };

      setEbooksList([newEbook, ...ebooksList]);
      setCurrentEbookId(newId);
      setSelectedChapterIndex(0);
      setIsGenerating(false);
      setThemeInput('');
      setActiveTab('sales'); // Redireciona para o site de vendas do novo e-book
    }, 1200);
  };

  const handleDeleteEbook = (id) => {
    if (ebooksList.length <= 1) return;
    const filtered = ebooksList.filter(b => b.id !== id);
    setEbooksList(filtered);
    if (currentEbookId === id) {
      setCurrentEbookId(filtered[0].id);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      {/* Header Superior */}
      <header className="border-b border-slate-800 bg-slate-900/90 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-indigo-400"/>
            <span className="font-bold text-lg text-white">EBookCraft Universal</span>
            <span className="text-xs bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded-full ml-2">
              {ebooksList.length} E-book(s) Gerados
            </span>
          </div>
          
          <nav className="flex gap-2">
            <button
              onClick={() => setActiveTab('generator')}
              className={`px-3 py-1.5 rounded-lg text-sm flex items-center gap-2 transition ${
                activeTab === 'generator' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <PlusCircle className="w-4 h-4"/> Gerar Novo E-book
            </button>

            <button
              onClick={() => setActiveTab('library')}
              className={`px-3 py-1.5 rounded-lg text-sm flex items-center gap-2 transition ${
                activeTab === 'library' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <FolderOpen className="w-4 h-4"/> Meus E-books
            </button>

            <button
              onClick={() => setActiveTab('reader')}
              className={`px-3 py-1.5 rounded-lg text-sm flex items-center gap-2 transition ${
                activeTab === 'reader' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <BookOpen className="w-4 h-4"/> Ler E-book (~60 págs)
            </button>

            <button
              onClick={() => setActiveTab('sales')}
              className={`px-3 py-1.5 rounded-lg text-sm flex items-center gap-2 transition ${
                activeTab === 'sales' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Eye className="w-4 h-4"/> Site de Vendas
            </button>

            <button
              onClick={() => setActiveTab('settings')}
              className={`px-3 py-1.5 rounded-lg text-sm flex items-center gap-2 transition ${
                activeTab === 'settings' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Settings className="w-4 h-4"/> Mercado Pago
            </button>
          </nav>
        </div>
      </header>

      {/* Conteúdo Principal */}
      <main className="max-w-7xl mx-auto px-4 py-8">

        {/* 1. GERADOR UNIVERSAL POR TEMA */}
        {activeTab === 'generator' && (
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="text-center space-y-2">
              <h1 className="text-3xl font-extrabold text-white">Gerador de E-books Sem Limite de Tema</h1>
              <p className="text-slate-400">Digite qualquer assunto para gerar instantaneamente um E-book completo de 10 capítulos (~60 páginas) e o site de divulgação.</p>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4 shadow-xl">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Tema ou Assunto do E-book:</label>
                <input
                  type="text"
                  value={themeInput}
                  onChange={(e) => setThemeInput(e.target.value)}
                  placeholder="Ex: Adestramento de Cães, Investimentos em Cripto, Airfryer Saudável..."
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl p-3 text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Público Alvo:</label>
                  <input
                    type="text"
                    value={targetAudience}
                    onChange={(e) => setTargetAudience(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Preço de Venda (R$):</label>
                  <input
                    type="text"
                    value={priceInput}
                    onChange={(e) => setPriceInput(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white text-sm focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <button
                onClick={handleGenerateUniversalEbook}
                disabled={isGenerating || !themeInput.trim()}
                className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition"
              >
                {isGenerating ? (
                  <>Criando E-book e Estruturando Capítulos...</>
                ) : (
                  <>
                    <Zap className="w-5 h-5"/> Criar E-book e Página de Vendas
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* 2. BIBLIOTECA DE MEUS E-BOOKS */}
        {activeTab === 'library' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-white">Sua Biblioteca de E-books Gerados</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ebooksList.map(book => (
                <div key={book.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className={`h-32 rounded-xl bg-gradient-to-br ${book.colorGradient} p-4 flex flex-col justify-between shadow-inner`}>
                      <span className="text-xs uppercase tracking-wider font-semibold text-white/80">{book.theme}</span>
                      <h3 className="font-extrabold text-white text-base line-clamp-2">{book.title}</h3>
                    </div>
                    <p className="text-xs text-slate-400 line-clamp-2">{book.subtitle}</p>
                    <div className="text-sm font-bold text-indigo-400">Preço: R$ {book.price}</div>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-slate-800">
                    <button
                      onClick={() => {
                        setCurrentEbookId(book.id);
                        setActiveTab('sales');
                      }}
                      className="flex-1 bg-indigo-600/30 hover:bg-indigo-600 text-indigo-200 hover:text-white border border-indigo-500/30 py-2 rounded-lg text-xs font-semibold transition text-center"
                    >
                      Ver Site de Vendas
                    </button>
                    <button
                      onClick={() => handleDeleteEbook(book.id)}
                      disabled={ebooksList.length <= 1}
                      className="p-2 text-slate-500 hover:text-red-400 disabled:opacity-30"
                    >
                      <Trash2 className="w-4 h-4"/>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. LEITOR DE E-BOOK */}
        {activeTab === 'reader' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-3">
              <div className="border-b border-slate-800 pb-2">
                <span className="text-xs text-indigo-400 font-semibold">Lendo no momento:</span>
                <h3 className="font-bold text-white text-sm truncate">{activeEbook.title}</h3>
              </div>
              <div className="space-y-1 max-h-[500px] overflow-y-auto">
                {activeEbook.chapters.map((chap, idx) => (
                  <button
                    key={chap.id}
                    onClick={() => setSelectedChapterIndex(idx)}
                    className={`w-full text-left p-3 rounded-lg text-sm flex justify-between items-center transition ${
                      selectedChapterIndex === idx ? 'bg-indigo-600/30 border border-indigo-500 text-white' : 'hover:bg-slate-800 text-slate-400'
                    }`}
                  >
                    <span className="truncate">{chap.title}</span>
                    <span className="text-xs text-slate-500 shrink-0 ml-2">{chap.pages}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="md:col-span-2 bg-slate-900 border border-slate-800 p-6 rounded-xl flex flex-col justify-between">
              <div className="space-y-4">
                <div className="border-b border-slate-800 pb-4">
                  <span className="text-xs text-indigo-400 font-semibold uppercase">{activeEbook.chapters[selectedChapterIndex].pages}</span>
                  <h2 className="text-xl font-bold text-white mt-1">{activeEbook.chapters[selectedChapterIndex].title}</h2>
                </div>
                <p className="text-slate-300 leading-relaxed">{activeEbook.chapters[selectedChapterIndex].content}</p>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-800 flex justify-between items-center">
                <button
                  disabled={selectedChapterIndex === 0}
                  onClick={() => setSelectedChapterIndex(prev => Math.max(0, prev - 1))}
                  className="px-4 py-2 bg-slate-800 text-sm text-slate-300 rounded-lg hover:bg-slate-700 disabled:opacity-40"
                >
                  Anterior
                </button>
                <button
                  disabled={selectedChapterIndex === activeEbook.chapters.length - 1}
                  onClick={() => setSelectedChapterIndex(prev => Math.min(activeEbook.chapters.length - 1, prev + 1))}
                  className="px-4 py-2 bg-indigo-600 text-sm text-white rounded-lg hover:bg-indigo-500 disabled:opacity-40"
                >
                  Próximo
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 4. LANDING PAGE DE VENDAS DO E-BOOK SELECIONADO */}
        {activeTab === 'sales' && (
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-center space-y-4">
              <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-3 py-1 rounded-full text-xs font-semibold uppercase">
                Oferta Especial - Tema: {activeEbook.theme}
              </span>
              <h1 className="text-4xl md:text-5xl font-black text-white leading-tight">{activeEbook.title}</h1>
              <p className="text-lg text-slate-400 max-w-2xl mx-auto">{activeEbook.subtitle}</p>
            </div>

            {/* Capa + Box de Checkout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className={`h-72 rounded-2xl bg-gradient-to-br ${activeEbook.colorGradient} p-6 flex flex-col justify-between shadow-2xl border border-white/10`}>
                <span className="text-xs uppercase font-bold tracking-widest text-white/70">E-book Digital PDF</span>
                <div>
                  <h2 className="text-2xl font-black text-white mb-2">{activeEbook.title}</h2>
                  <p className="text-xs text-white/80">Público: {activeEbook.audience}</p>
                </div>
                <div className="text-xs text-white/60">60 Páginas • 10 Capítulos</div>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
                <div>
                  <span className="text-xs text-slate-400 line-through">De R$ 97,00</span>
                  <div className="text-3xl font-black text-white">Por R$ {activeEbook.price}</div>
                  <p className="text-xs text-emerald-400 flex items-center gap-1 mt-1">
                    <CheckCircle className="w-3.5 h-3.5"/> Pagamento seguro via PIX ou Cartão
                  </p>
                </div>

                <a
                  href={mpLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-xl text-base flex items-center justify-center gap-2 transition shadow-lg shadow-emerald-900/20"
                >
                  Comprar Agora via Mercado Pago <ArrowRight className="w-5 h-5"/>
                </a>
              </div>
            </div>

            {/* Conteúdo dos 10 Capítulos */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Layers className="w-5 h-5 text-indigo-400"/> O que você vai encontrar neste livro:
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {activeEbook.chapters.map(chap => (
                  <div key={chap.id} className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5"/>
                    <div>
                      <h4 className="font-semibold text-white text-sm">{chap.title}</h4>
                      <p className="text-xs text-slate-400">{chap.pages}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 5. CONFIGURAÇÕES DO MERCADO PAGO */}
        {activeTab === 'settings' && (
          <div className="max-w-xl mx-auto bg-slate-900 border border-slate-800 p-6 rounded-2xl space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-indigo-400"/> Configurar Link de Checkout
            </h2>
            <p className="text-sm text-slate-400">Este é o seu link do Mercado Pago aplicado a todos os botões de compra:</p>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">Seu Link do Mercado Pago:</label>
              <input
                type="text"
                value={mpLink}
                onChange={(e) => setMpLink(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-white text-sm focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>
        )}

      </main>
    </div>
  );
}
