---
layout: homepage
title: Leituras
permalink: /reading/
author_profile: false
---

<style>
/* Estilos específicos desta página — design system global em /assets/css/design-system.css */

/* Título de seção com ícone */
.section-title {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.section-title .icon {
  font-size: 1.5rem;
}

/* Reading Grid */
.reading-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}

.reading-card {
  background: #ffffff;
  border-radius: 0.75rem;
  padding: 1.25rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  transition: all 0.3s ease;
}

.reading-card:hover {
  box-shadow: 0 4px 12px rgba(0, 77, 45, 0.1);
}

.reading-card a {
  color: var(--primary);
  text-decoration: none;
  font-weight: 600;
  font-size: 1rem;
  display: block;
  margin-bottom: 0.25rem;
}

.reading-card a:hover {
  text-decoration: underline;
}

.reading-card .author {
  color: var(--text-secondary);
  font-size: 0.85rem;
  font-style: italic;
}

/* Category Section */
.category-section {
  margin-bottom: 3rem;
}

/* Responsive - Mobile First */
@media (max-width: 480px) {
  .section-title { gap: 0.5rem; }
  .section-title .icon { font-size: 1.25rem; }
  .reading-grid { grid-template-columns: 1fr; gap: 0.75rem; }
  .reading-card { padding: 1rem; }
  .reading-card a { font-size: 0.9rem; }
  .reading-card .author { font-size: 0.8rem; }
  .category-section { margin-bottom: 2rem; }
}

@media (min-width: 481px) and (max-width: 768px) {
  .reading-grid { grid-template-columns: 1fr; }
}
</style>

<div class="page-wrapper">

<section class="page-hero">
  <div class="container">
    <h1>Recursos de Pesquisa</h1>
    <p>Materiais de apoio para orientandos e pesquisadores</p>
  </div>
</section>

<section class="section">
  <div class="container"><div class="max-w-6xl">
    <p style="color: var(--text-secondary); text-align: center; margin-bottom: 3rem;">Algumas sugestões, sem uma ordem específica (algumas delas retiradas de <a href="https://gustavopinto.org" target="_blank" style="color: var(--primary);">gustavopinto.org</a>)</p>

    <div class="category-section">
      <h2 class="section-title"> Trabalho de Conclusão de Curso</h2>
      <div class="reading-grid">
        <div class="reading-card">
          <a href="/assets/docs/TCC.pdf" target="_blank">Guia de Sobrevivência do TCC</a>
          <div class="author">por Carla Rocha</div>
        </div>
      </div>
    </div>

    <div class="category-section">
      <h2 class="section-title"> Leitura Obrigatória</h2>
      <div class="reading-grid">
        <div class="reading-card">
          <a href="https://youtube.com/playlist?list=PLFFHHqnY3q2FLjtGKYuI-V-z9u7jzBOb_" target="_blank">Talk like a BOSS - rodas de conversas</a>
          <div class="author">por Big Open Source Sibling (BOSS)</div>
        </div>
        <div class="reading-card">
          <a href="https://www.slideshare.net/cameraculture/raskar-phd-and-ms-thesis-guidance" target="_blank">Orientação para Tese de Doutorado e Mestrado</a>
          <div class="author">por Ramesh Raskar</div>
        </div>
        <div class="reading-card">
          <a href="https://www.nature.com/articles/d41586-018-02404-4" target="_blank">Como escrever um artigo de primeira classe</a>
          <div class="author">por Virginia Gewin</div>
        </div>
        <div class="reading-card">
          <a href="https://homes.cs.washington.edu/~mernst/advice/" target="_blank">Conselhos para pesquisadores e estudantes</a>
          <div class="author">por Michael Ernst</div>
        </div>
        <div class="reading-card">
          <a href="http://matt.might.net/articles/grad-student-resolutions/" target="_blank">12 resoluções para estudantes de pós-graduação</a>
          <div class="author">por Matt Might</div>
        </div>
        <div class="reading-card">
          <a href="https://www.scielo.br/pdf/clin/v69n3/1807-5932-clin-69-03-153.pdf" target="_blank">Escrevendo artigos científicos como falante nativo de inglês</a>
          <div class="author">Dicas para falantes de português</div>
        </div>
        <div class="reading-card">
          <a href="https://ieeexplore.ieee.org/document/799955" target="_blank">Métodos qualitativos em estudos empíricos de ES</a>
          <div class="author">IEEE</div>
        </div>
        <div class="reading-card">
          <a href="https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1006914" target="_blank">Dez regras simples para laboratórios mais saudáveis</a>
          <div class="author">PLOS Computational Biology</div>
        </div>
      </div>
    </div>

    <div class="category-section">
      <h2 class="section-title"> Escrita de Artigos</h2>
      <div class="reading-grid">
        <div class="reading-card">
          <a href="https://users.ece.cmu.edu/~koopman/essays/abstract.html" target="_blank">Como Escrever um Resumo</a>
          <div class="author">por Philip Koopman</div>
        </div>
        <div class="reading-card">
          <a href="http://sarahnadi.org/writing-papers/" target="_blank">Escrevendo Artigos Acadêmicos</a>
          <div class="author">por Sarah Nadi</div>
        </div>
        <div class="reading-card">
          <a href="http://www.cis.famu.edu/~cen5055joe/Administrative/HowToWrite_ResearchPaper.pdf" target="_blank">Escrevendo Boas Pesquisas em Engenharia de Software</a>
          <div class="author">por Mary Shaw</div>
        </div>
        <div class="reading-card">
          <a href="https://www.microsoft.com/en-us/research/academic-program/write-great-research-paper" target="_blank">Como escrever um ótimo artigo de pesquisa</a>
          <div class="author">por Simon Peyton Jones</div>
        </div>
      </div>
    </div>

    <div class="category-section">
      <h2 class="section-title"> Apresentações</h2>
      <div class="reading-grid">
        <div class="reading-card">
          <a href="https://www.microsoft.com/en-us/research/academic-program/give-great-research-talk" target="_blank">Como fazer uma ótima apresentação de pesquisa</a>
          <div class="author">por Simon Peyton Jones</div>
        </div>
        <div class="reading-card">
          <a href="http://andreas-zeller.blogspot.com.br/2013/10/summarizing-your-presentation-with.html" target="_blank">Resumindo sua apresentação com mini slides</a>
          <div class="author">por Andreas Zeller</div>
        </div>
      </div>
    </div>

    <div class="category-section">
      <h2 class="section-title"> Rejeições</h2>
      <div class="reading-grid">
        <div class="reading-card">
          <a href="https://medium.com/@cfiesler/tenured-professor-rogers-talks-about-imposter-syndrome-229e0a546ac1" target="_blank">Professor Titular Rogers Fala Sobre: Síndrome do Impostor</a>
          <div class="author">por Casey Fiesler</div>
        </div>
      </div>
    </div>

    <div class="category-section">
      <h2 class="section-title"> Tópicos Gerais</h2>
      <div class="reading-grid">
        <div class="reading-card">
          <a href="https://medium.com/@lappisunbfga/what-i-wish-i-knew-before-starting-my-first-chatbot-project-66e5208f77dd" target="_blank">O que eu gostaria de saber antes de começar meu primeiro projeto de Chatbot</a>
          <div class="author">por Carla Rocha</div>
        </div>
        <div class="reading-card">
          <a href="https://medium.com/@lappisunbfga/desafios-ensino-de-ti-em-tempo-de-pandemia-o-futuro-é-colaborativo-e7aa183bb3d7" target="_blank">Desafios do ensino de TI em tempos de pandemia</a>
          <div class="author">por Carla Rocha</div>
        </div>
      </div>
    </div>

  </div></div>
</section>

</div>
