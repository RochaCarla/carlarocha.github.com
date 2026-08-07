---
layout: homepage
title: Publicações
permalink: /publications/
author_profile: false
---

<style>
/* Estilos específicos desta página — design system global em /assets/css/design-system.css */

/* Publication Cards */
.pub-grid {
  display: grid;
  gap: 1.5rem;
}

.pub-card {
  background: #ffffff;
  border-radius: 1rem;
  padding: 1.5rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
  transition: all 0.3s ease;
  position: relative;
}

.pub-card:hover {
  box-shadow: 0 8px 24px rgba(0, 77, 45, 0.1);
}

.pub-card.highlight {
  border-left: 4px solid var(--primary);
}

.pub-card .badge {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: var(--primary);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.75rem;
  font-weight: 600;
}

.pub-card .year {
  color: var(--primary);
  font-size: 0.85rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.pub-card .title {
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--foreground);
  margin-bottom: 0.5rem;
  line-height: 1.4;
}

.pub-card .authors {
  color: var(--text-secondary);
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
}

.pub-card .venue {
  color: var(--text-secondary);
  font-size: 0.85rem;
  font-style: italic;
  margin-bottom: 0.75rem;
}

.pub-card .citations {
  display: inline-block;
  background: var(--card-bg);
  color: var(--primary);
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.8rem;
  font-weight: 600;
}

/* Year Section */
.year-group {
  margin-bottom: 3rem;
}

.year-title {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.year-title h3 {
  font-size: 1.5rem;
  color: var(--foreground);
  margin: 0;
}

.year-title .count {
  background: var(--primary);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.8rem;
  font-weight: 600;
}

/* Info Section */
.info-text {
  color: var(--text-secondary);
  font-size: 1rem;
  line-height: 1.7;
  max-width: 800px;
}

.info-text a {
  color: var(--primary);
  text-decoration: none;
}

.info-text a:hover {
  text-decoration: underline;
}

/* Responsive - Mobile First */
@media (max-width: 480px) {
  .pub-card { padding: 1rem; border-radius: 0.75rem; }
  .pub-card .title { font-size: 1rem; }
  .pub-card .badge { top: 0.5rem; right: 0.5rem; font-size: 0.65rem; padding: 0.2rem 0.5rem; }
  .year-title h3 { font-size: 1.25rem; }
  .info-text { font-size: 0.9rem; }
}
</style>

<div class="page-wrapper">

<section class="page-hero">
  <div class="container">
    <h1>Publicações Científicas</h1>
    <p>Produção acadêmica em Engenharia de Software, DevOps, MLOps e Software Livre</p>
    <div class="external-links">
      <a href="https://scholar.google.com/citations?user=_y8XHnAAAAAJ&hl=pt-BR" class="external-link" target="_blank">Google Scholar</a>
      <a href="http://lattes.cnpq.br/2831991076751452" class="external-link" target="_blank">Currículo Lattes</a>
      <a href="https://books.apple.com/us/author/carla-rocha/id522601238" class="external-link" target="_blank">Apple Books</a>
    </div>
  </div>
</section>

<section class="section">
  <div class="container"><div class="max-w-6xl">
    <div class="section-header"><div class="section-line"></div><span class="section-label">Sobre</span></div>
    <div class="info-text">
      <p>Sou membro ativo do grupo de pesquisa em <a href="http://dgp.cnpq.br/dgp/espelhogrupo/633486" target="_blank">Sistemas de Software, Ciência e Engenharia de Dados e Computação de Alto Desempenho</a> vinculado ao Instituto de Matemática e Estatística da Universidade de São Paulo (IME-USP).</p>
      <p>Atualmente participo do programa de mestrado profissionalizante <a href="https://ppca.unb.br" target="_blank">PPCA</a> na Universidade de Brasília (UnB). Além disso, atuo como coordenadora do laboratório de pesquisa aplicada <a href="https://lablivre.unb.br/" target="_blank">Lab Livre</a>, um espaço de referência na UnB para estudos e pesquisas em áreas tecnológicas de vanguarda.</p>
    </div>
  </div></div>
</section>

<section class="section" style="background: var(--surface-low);">
  <div class="container"><div class="max-w-6xl">
    <div class="section-header"><div class="section-line"></div><span class="section-label">Destaques</span></div>
    <h2 class="section-title">Publicações de Alto Impacto</h2>
    <div class="pub-grid">
      <div class="pub-card highlight">
        <span class="badge">836 citações</span>
        <div class="year">2019 • ACM Computing Surveys</div>
        <div class="title">A survey of DevOps concepts and challenges</div>
        <div class="authors">L Leite, C Rocha, F Kon, D Milojicic, P Meirelles</div>
        <div class="venue">ACM Computing Surveys (CSUR) 52 (6), 1-35</div>
      </div>
      <div class="pub-card highlight">
        <span class="badge">36 citações</span>
        <div class="year">2019 • OpenSym</div>
        <div class="title">FLOSS FAQ chatbot project reuse: how to allow nonexperts to develop a chatbot</div>
        <div class="authors">ART de Lacerda, CSR Aguiar</div>
        <div class="venue">Proceedings of the 15th International Symposium on Open Collaboration</div>
      </div>
      <div class="pub-card highlight">
        <span class="badge">34 citações</span>
        <div class="year">2021 • ICSE-SEET</div>
        <div class="title">Qualifying software engineers undergraduates in DevOps</div>
        <div class="authors">I Alves, C Rocha</div>
        <div class="venue">IEEE/ACM 43rd International Conference on Software Engineering</div>
      </div>
      <div class="pub-card highlight">
        <span class="badge">30 citações</span>
        <div class="year">2024 • Journal of Systems and Software</div>
        <div class="title">Harmonizing DevOps taxonomies—A grounded theory study</div>
        <div class="authors">J Díaz, J Pérez, I Alves, F Kon, L Leite, P Meirelles, C Rocha</div>
        <div class="venue">Journal of Systems and Software 208, 111908</div>
      </div>
    </div>
  </div></div>
</section>

<section class="section">
  <div class="container"><div class="max-w-6xl">
    <div class="section-header"><div class="section-line"></div><span class="section-label">Produção</span></div>
    <h2 class="section-title">Lista Completa de Publicações</h2>
    
    <div class="year-group">
      <div class="year-title"><h3>2026</h3><span class="count">2</span></div>
      <div class="pub-grid">
        <div class="pub-card">
          <div class="year">SEMISH '26 (Seminário Integrado de Software e Hardware, CSBC)</div>
          <div class="title">Reducing Computational Waste in Configuration Management Through a Lazy Loading and Delta Driven Approach</div>
          <div class="authors">CR Oliveira, AA Melo, C Rocha, I Alves</div>
          <div class="venue">Seminário Integrado de Software e Hardware (SEMISH), 590-601</div>
          <span class="citations">Novo</span>
        </div>
        <div class="pub-card">
          <div class="year">WSESE '26 (IEEE/ACM, co-localizado com o ICSE)</div>
          <div class="title"><a href="https://doi.org/10.1145/3786149.3788307" target="_blank">Operationalizing Software Engineering Theories for Practical Validation</a></div>
          <div class="authors">I Alves, F Kon, J Díaz, C Rocha</div>
          <div class="venue">International Workshop on Methodological Issues with Empirical Studies in Software Engineering</div>
          <span class="citations">1 citação</span>
        </div>
      </div>
    </div>

    <div class="year-group">
      <div class="year-title"><h3>2025</h3><span class="count">4</span></div>
      <div class="pub-grid">
        <div class="pub-card">
          <div class="year">Revista do Serviço Público (ENAP)</div>
          <div class="title"><a href="https://revista.enap.gov.br/index.php/RSP/article/view/10305" target="_blank">Colaboração multissetorial para desenvolvimento e manutenção de soluções tecnológicas de participação</a></div>
          <div class="authors">CSR Aguiar, I Alves, L Gomes, B Pinos, L Bellix, H Parra</div>
          <span class="citations">Novo</span>
        </div>
        <div class="pub-card">
          <div class="year">arXiv preprint</div>
          <div class="title"><a href="https://arxiv.org/abs/2511.01545" target="_blank">From Pre-labeling to Production: Engineering Lessons from a Machine Learning Pipeline in the Public Sector</a></div>
          <div class="authors">R Ferreira, G da Silva, C Rocha, G Pinto</div>
          <span class="citations">1 citação</span>
        </div>
        <div class="pub-card">
          <div class="year">arXiv preprint</div>
          <div class="title"><a href="https://arxiv.org/abs/2509.21292" target="_blank">Semantic Clustering of Civic Proposals: A Case Study on Brazil's National Participation Platform</a></div>
          <div class="authors">R Ferreira, G da Silva, C Rocha, G Pinto</div>
          <span class="citations">1 citação</span>
        </div>
        <div class="pub-card">
          <div class="year">LASDiGov 2025</div>
          <div class="title">Plataforma de Integração de Sistemas Estruturantes da Execução Financeira Federal</div>
          <div class="authors">I Alves, J Egewarth, L Bellix, A Reis, C Rocha</div>
          <div class="venue">Latin American Symposium on Digital Government</div>
          <span class="citations">Novo</span>
        </div>
      </div>
    </div>

    <div class="year-group">
      <div class="year-title"><h3>2024</h3><span class="count">1</span></div>
      <div class="pub-grid">
        <div class="pub-card">
          <div class="year">Journal of Systems and Software</div>
          <div class="title">Harmonizing DevOps taxonomies—A grounded theory study</div>
          <div class="authors">J Díaz, J Pérez, I Alves, F Kon, L Leite, P Meirelles, C Rocha</div>
          <span class="citations">30 citações</span>
        </div>
      </div>
    </div>

    <div class="year-group">
      <div class="year-title"><h3>2023</h3><span class="count">5</span></div>
      <div class="pub-grid">
        <div class="pub-card">
          <div class="year">IEEE Transactions on Engineering Management</div>
          <div class="title">Practices for managing machine learning products: A multivocal literature review</div>
          <div class="authors">I Alves, LAF Leite, P Meirelles, F Kon, CSR Aguiar</div>
          <span class="citations">28 citações</span>
        </div>
        <div class="pub-card">
          <div class="year">IEEE Transactions on Engineering Management</div>
          <div class="title">When technical solutions are not enough: using software concepts to analyze challenges at delivery processes</div>
          <div class="authors">TP Vidigal, W Prodanov, CSR Aguiar</div>
          <span class="citations">2 citações</span>
        </div>
        <div class="pub-card">
          <div class="year">TechRxiv</div>
          <div class="title">Learning DevOps with an industrial perspective in the software engineering curricula</div>
          <div class="authors">C Rocha, I Alves, JE Pérez-Martínez, J Díaz</div>
          <span class="citations">2 citações</span>
        </div>
        <div class="pub-card">
          <div class="year">TechRxiv preprint</div>
          <div class="title">Trans Perspective in Software Engineering</div>
          <div class="authors">C Rocha, M Joranhezon, FM Fleury</div>
          <span class="citations">Preprint</span>
        </div>
        <div class="pub-card">
          <div class="year">arXiv preprint</div>
          <div class="title"><a href="https://arxiv.org/abs/2302.00033" target="_blank">Harmonizing DevOps Taxonomies—Theory Operationalization and Testing</a></div>
          <div class="authors">I Alves, J Pérez, J Díaz, D López-Fernández, M Pais, F Kon, C Rocha</div>
          <span class="citations">1 citação</span>
        </div>
      </div>
    </div>

    <div class="year-group">
      <div class="year-title"><h3>2021</h3><span class="count">3</span></div>
      <div class="pub-grid">
        <div class="pub-card">
          <div class="year">ICSE-SEET</div>
          <div class="title">Qualifying software engineers undergraduates in DevOps—challenges of introducing technical and non-technical concepts</div>
          <div class="authors">I Alves, C Rocha</div>
          <span class="citations">34 citações</span>
        </div>
        <div class="pub-card">
          <div class="year">WBMA (Brazilian Workshop on Agile Methods)</div>
          <div class="title">Assuring the Evolvability of Legacy Systems in DevOps Transformation/Adoption: Insights of an Experience Report</div>
          <div class="authors">I Alves, C Rocha</div>
          <span class="citations">1 citação</span>
        </div>
        <div class="pub-card">
          <div class="year">IFIP OSS Conference</div>
          <div class="title">OSS Scripting System for Game Development in Rust</div>
          <div class="authors">PDS da Silva, RO Campos, C Rocha</div>
          <span class="citations">3 citações</span>
        </div>
      </div>
    </div>

    <div class="year-group">
      <div class="year-title"><h3>2019</h3><span class="count">4</span></div>
      <div class="pub-grid">
        <div class="pub-card">
          <div class="year">ACM Computing Surveys</div>
          <div class="title">A survey of DevOps concepts and challenges</div>
          <div class="authors">L Leite, C Rocha, F Kon, D Milojicic, P Meirelles</div>
          <span class="citations">836 citações</span>
        </div>
        <div class="pub-card">
          <div class="year">OpenSym</div>
          <div class="title">FLOSS FAQ chatbot project reuse: how to allow nonexperts to develop a chatbot</div>
          <div class="authors">ART de Lacerda, CSR Aguiar</div>
          <span class="citations">36 citações</span>
        </div>
        <div class="pub-card">
          <div class="year">ICCSA</div>
          <div class="title">A students' perspective of native and cross-platform approaches for mobile application development</div>
          <div class="authors">P Meirelles, CSR Aguiar, F Assis, R Siqueira, A Goldman</div>
          <span class="citations">25 citações</span>
        </div>
        <div class="pub-card">
          <div class="year">Springer Nature (livro / editoria)</div>
          <div class="title">Agile Methods: 10th Brazilian Workshop, WBMA 2019, Belo Horizonte, Brazil, September 11, 2019, Revised Selected Papers</div>
          <div class="authors">P Meirelles, MA Nelson, C Rocha (eds.)</div>
          <div class="venue">Communications in Computer and Information Science, Springer Nature</div>
          <span class="citations">Livro</span>
        </div>
      </div>
    </div>

    <div class="year-group">
      <div class="year-title"><h3>2016</h3><span class="count">1</span></div>
      <div class="pub-grid">
        <div class="pub-card">
          <div class="year">Universitas Psychologica</div>
          <div class="title">A influência da intensidade emocional no reconhecimento de emoções em faces por crianças brasileiras</div>
          <div class="authors">JS Rocha Aguiar, AI de Paiva Silva, CS Rocha Aguiar, N Torro-Alves, W Cristina de Souza</div>
          <span class="citations">17 citações</span>
        </div>
      </div>
    </div>

    <div class="year-group">
      <div class="year-title"><h3>2014-2015</h3><span class="count">3</span></div>
      <div class="pub-grid">
        <div class="pub-card">
          <div class="year">SPIE 2015</div>
          <div class="title">Development of simulation interfaces for evaluation task with physiological data and virtual reality</div>
          <div class="authors">MR Miranda, H Costa, L Oliveira, T Bernardes, C Aguiar, C Miosso, A Rocha</div>
          <span class="citations">3 citações</span>
        </div>
        <div class="pub-card">
          <div class="year">SPIE 2014</div>
          <div class="title">Embodiments, visualizations, and immersion with enactive affective systems</div>
          <div class="authors">D Domingues, CJ Miosso, SF Rodrigues, CSR Aguiar, TF Lucena, M Miranda, AF Rocha, R Raskar</div>
          <span class="citations">20 citações</span>
        </div>
        <div class="pub-card">
          <div class="year">Int. Journal of Computer, Information Science and Engineering</div>
          <div class="title">Contextual Sentiment Analysis with Untrained Annotators</div>
          <div class="authors">LA Silva, CR Aguiar</div>
          <div class="venue">IJCISE 8 (3)</div>
          <span class="citations">1 citação</span>
        </div>
      </div>
    </div>

    <div class="year-group">
      <div class="year-title"><h3>2005-2009</h3><span class="count">5</span></div>
      <div class="pub-grid">
        <div class="pub-card">
          <div class="year">IEEE/RSJ IROS 2009</div>
          <div class="title">Pairwise region-based scan alignment</div>
          <div class="authors">CSR Aguiar, S Druon, A Crosnier</div>
          <div class="venue">IEEE/RSJ International Conference on Intelligent Robots and Systems</div>
          <span class="citations">1 citação</span>
        </div>
        <div class="pub-card">
          <div class="year">SBAI 2007</div>
          <div class="title">Planejamento de trajetória para o robô omni utilizando o algoritmo mapa de rotas probabilístico</div>
          <div class="authors">BV Adôrno, CSR Aguiar, GA Borges</div>
          <span class="citations">9 citações</span>
        </div>
        <div class="pub-card">
          <div class="year">IEEE/RSJ IROS 2007</div>
          <div class="title">3D datasets segmentation based on local attribute variation</div>
          <div class="authors">CSR Aguiar, S Druon, A Crosnier</div>
          <span class="citations">6 citações</span>
        </div>
        <div class="pub-card">
          <div class="year">CGIV 2007</div>
          <div class="title">Hierarchical segmentation for unstructured and unfiltered range images</div>
          <div class="authors">CSR Aguiar, S Druon, A Crosnier</div>
          <div class="venue">Computer Graphics, Imaging and Visualisation (CGIV 2007), 261-267</div>
          <span class="citations">2 citações</span>
        </div>
        <div class="pub-card">
          <div class="year">SBAI 2005</div>
          <div class="title">Estimação de parâmetros geométricos de um robô móvel omnidirecional</div>
          <div class="authors">CSR Aguiar, FMGSA Oliveira, GA Borges</div>
          <div class="venue">VII Simpósio Brasileiro de Automação Inteligente / II IEEE Latin-American Robotics Symposium</div>
          <span class="citations">4 citações</span>
        </div>
      </div>
    </div>

  </div></div>
</section>

</div>



