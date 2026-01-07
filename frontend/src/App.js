import React, { useState } from 'react';
import Form from './components/Form/Form';
import RecommendationList from './components/RecommendationList/RecommendationList';

function App() {
  const [ recommendations, setRecommendations ] = useState([]);

  const onRecommendationsChange = (recommendations) => {
    setRecommendations(recommendations);
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(at_top_right,_var(--tw-gradient-stops))] from-gray-100 via-slate-50 to-gray-200 flex flex-col items-center justify-center px-4 py-12">     
      <h1 className="text-4xl font-black tracking-tight text-slate-800 mb-10 text-center">
        Recomendador de Produtos RD Station
      </h1>

      <div className="bg-white/90 backdrop-blur-sm w-full max-w-6xl p-8 md:p-10 rounded-[2rem] shadow-2xl shadow-slate-200/50 border border-white grid grid-cols-1 md:grid-cols-2 gap-6">
        
        <div className="col-span-1 md:col-span-2">
          <p className="text-[16px] leading-relaxed text-slate-600 font-medium">
            Bem-vindo ao Recomendador de Produtos RD Station. Aqui você pode encontrar uma variedade de produtos da RD Station, cada um projetado para atender às necessidades específicas do seu negócio. De CRM a Marketing, de Conversas a Inteligência Artificial, temos uma solução para ajudar você a alcançar seus objetivos. Use o formulário abaixo para selecionar suas preferências e funcionalidades desejadas e receba recomendações personalizadas de produtos que melhor atendam às suas necessidades.
          </p>
        </div>

        <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100 ring-1 ring-slate-900/5 transition-hover hover:shadow-md">
          <Form onRecommendationsChange={onRecommendationsChange} />
        </div>

        <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-100 ring-1 ring-slate-900/5 transition-hover hover:shadow-md">
          <RecommendationList recommendations={recommendations} />
        </div>
      </div>
    </div>
  );
}

export default App;
