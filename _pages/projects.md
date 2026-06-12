---
layout: posts
author_profile: false
permalink: /projects/
sidebar: false
---

<style>
/* Estilos específicos desta página — design system global em /assets/css/design-system.css */

/* Hide sidebar - both sides */
.sidebar, .author__avatar, .author__content, .author__urls-wrapper,
.sidebar__right, .sidebar__left, .toc, .toc__menu {
  display: none !important;
}
/* Largura e margens do #main e do .archive vêm do design system global.
   O conteúdo desta página é renderizado direto em .archive (layout posts). */

/* Texto de introdução — mesma medida de leitura das demais páginas (800px) */
.archive > p {
  max-width: 800px;
  font-size: 1rem;
  line-height: 1.7;
  color: var(--text-body);
  margin-bottom: 1.5rem;
}

.archive > p a {
  color: var(--primary);
  text-decoration: none;
  font-weight: 500;
  word-break: break-word;
}

.archive > p a:hover {
  color: var(--primary-container);
  text-decoration: underline;
}

.archive > h2 {
  margin: 2.5rem 0 1rem 0;
}

/* Hero Section (full-bleed dentro do layout posts) */
.hero-proj {
  background: var(--gradient-surface);
  padding: 3rem 1.5rem;
  text-align: center;
  border-bottom: 1px solid var(--border);
  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
  margin-top: -2rem;
  margin-bottom: 2rem;
}

.hero-proj h1 {
  font-size: 2rem;
  margin-bottom: 0.75rem;
  color: var(--foreground);
  font-weight: 700;
}

.hero-proj p {
  font-size: 1rem;
  color: var(--text-secondary);
  max-width: 600px;
  margin: 0 auto 1.5rem auto;
}

.hero-proj .external-links {
  margin-top: 0;
}

@media (max-width: 768px) {
  .hero-proj { padding: 2rem 1rem; }
  .hero-proj h1 { font-size: 1.5rem; }
}

/* Grupos de Pesquisa (CNPq) */
.research-groups {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
  margin: 1.5rem 0 2.5rem 0;
}

.rg-card {
  background: #ffffff;
  border-radius: 1rem;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  border-left: 4px solid var(--primary);
  transition: all 0.3s ease;
}

.rg-card:hover {
  box-shadow: 0 8px 24px rgba(0, 77, 45, 0.1);
}

.rg-badge {
  display: inline-block;
  background: var(--primary);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.75rem;
  font-weight: 600;
  margin-bottom: 0.75rem;
}

.rg-card h3 {
  font-size: 1.05rem;
  line-height: 1.4;
  margin: 0 0 0.5rem 0;
}

.rg-card h3 a {
  color: var(--foreground);
  text-decoration: none;
}

.rg-card h3 a:hover {
  color: var(--primary);
}

.rg-card .rg-meta {
  color: var(--text-secondary);
  font-size: 0.85rem;
  margin: 0 0 0.5rem 0;
  text-align: left;
}

.rg-card .rg-desc {
  color: var(--text-secondary);
  font-size: 0.9rem;
  margin: 0;
  text-align: left;
}

@media (max-width: 768px) {
  .research-groups { grid-template-columns: 1fr; }
}
</style>

<div class="hero-proj">
  <h1>Projetos de Pesquisa</h1>
  <p>Pesquisa aplicada em Engenharia de Dados, Participação Digital, DevOps, MLOps e Software Livre</p>
  <div class="external-links">
    <a href="https://lablivre.unb.br/" class="external-link" target="_blank">Lab Livre</a>
    <a href="http://lattes.cnpq.br/2831991076751452" class="external-link" target="_blank">Currículo Lattes</a>
    <a href="https://summerofcode.withgoogle.com/archive/2024/organizations/lappis" class="external-link" target="_blank">GSoC 2024</a>
  </div>
</div>

Faço parte diversos projetos de pesquisa, tanto com grupos de pesquisa quanto com departamentos de Pesquisa e Desenvolvimento (P&D) de empresas. Participo do grupo de pesquisa com [IME-USP](http://dgp.cnpq.br/dgp/espelhogrupo/633486) "Sistemas de Software, Ciência e Engenharia de Dados e Computação de Alto Desempenho".

Atuo como uma das coordenadoras do laboratório de pesquisa aplicada [LAPPIS](https://lablivre.unb.br/), onde tenho a oportunidade de liderar várias iniciativas de pesquisa aplicada em colaboração com agências governamentais e empresas privadas. Ao longo do meu percurso, supervisionei mais de 70 bolsas de pesquisa.

A maioria dos projetos pesquisa aplicada em que estou engajada está focada no desenvolvimento de software, sendo distribuído como Software Livre. Apresento aqui os principais projetos ativos e passados. Para mais detalhes, entre no [Lattes](http://lattes.cnpq.br/2831991076751452).

## Grupos de Pesquisa (CNPq)

<div class="research-groups">
  <div class="rg-card">
    <span class="rg-badge">Líder do grupo</span>
    <h3><a href="http://dgp.cnpq.br/dgp/espelhogrupo/831645" target="_blank">Sistemas de Software e Aprendizado de Máquina, Engenharia de Dados e Ecossistemas de Software Livre</a></h3>
    <p class="rg-meta">Universidade de Brasília (UnB) • desde 2024</p>
    <p class="rg-desc">Grupo certificado no Diretório dos Grupos de Pesquisa do CNPq, liderado por Carla Rocha, com linhas de pesquisa em sistemas de software, aprendizado de máquina, engenharia de dados e ecossistemas de software livre.</p>
  </div>
  <div class="rg-card">
    <span class="rg-badge">Pesquisadora</span>
    <h3><a href="http://dgp.cnpq.br/dgp/espelhogrupo/633486" target="_blank">Sistemas de Software, Ciência e Engenharia de Dados e Computação de Alto Desempenho</a></h3>
    <p class="rg-meta">Universidade de São Paulo (IME-USP) • desde 1992</p>
    <p class="rg-desc">Grupo do Departamento de Ciência da Computação do IME-USP, liderado por Alfredo Goldman e Fabio Kon, do qual participo como pesquisadora.</p>
  </div>
</div>

Em 2024, o LAPPIS foi selecionado como organização participante do [Google Summer of Code (GSoC) 2024](https://summerofcode.withgoogle.com/archive/2024/organizations/lappis), programa global do Google que conecta estudantes a projetos de código aberto. Esta participação reforça nosso compromisso com a comunidade de Software Livre e a formação de novos desenvolvedores.
