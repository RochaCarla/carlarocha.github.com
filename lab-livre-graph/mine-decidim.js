#!/usr/bin/env node

const https = require('https');
const fs = require('fs');
const path = require('path');

// ============ CONFIGURAÇÃO ============
const GITLAB_TOKEN_MANUAL = '';  // <-- Cole seu token aqui
const PROJECT_PATH = 'lappis-unb/decidimbr/decidim-govbr';
// =======================================

const GITLAB_HOST = 'gitlab.com';
const TOKEN = GITLAB_TOKEN_MANUAL || process.env.GITLAB_TOKEN;

if (!TOKEN) {
  console.log('⚠️  GITLAB_TOKEN não definido. Usando acesso público.');
}

function gitlabRequest(endpoint) {
  return new Promise((resolve, reject) => {
    const headers = {
      'User-Agent': 'Lab-Livre-Graph-Miner',
      'Accept': 'application/json'
    };
    if (TOKEN) {
      headers['PRIVATE-TOKEN'] = TOKEN;
    }
    const options = {
      hostname: GITLAB_HOST,
      path: `/api/v4${endpoint}`,
      headers
    };

    https.get(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        if (res.statusCode === 200) {
          resolve(JSON.parse(data));
        } else {
          reject(new Error(`GitLab API error: ${res.statusCode} - ${data}`));
        }
      });
    }).on('error', reject);
  });
}

async function getAllPages(endpoint) {
  let allData = [];
  let page = 1;
  
  while (true) {
    const separator = endpoint.includes('?') ? '&' : '?';
    const data = await gitlabRequest(`${endpoint}${separator}per_page=100&page=${page}`);
    if (data.length === 0) break;
    allData = allData.concat(data);
    page++;
    if (data.length < 100) break;
  }
  
  return allData;
}

async function mine() {
  console.log(`🔍 Minerando repositório: ${PROJECT_PATH}`);
  
  // Buscar info do projeto
  const projectEncoded = encodeURIComponent(PROJECT_PATH);
  console.log('📦 Buscando informações do projeto...');
  
  const project = await gitlabRequest(`/projects/${projectEncoded}`);
  console.log(`   Projeto: ${project.name}`);
  
  // Buscar contribuidores (commits)
  console.log('👥 Buscando contribuidores...');
  const contributors = await getAllPages(`/projects/${projectEncoded}/repository/contributors`);
  console.log(`   Encontrados ${contributors.length} contribuidores`);
  
  // Buscar membros do projeto para ter avatars
  console.log('🖼️  Buscando avatars dos membros...');
  let members = [];
  try {
    members = await getAllPages(`/projects/${projectEncoded}/members/all`);
  } catch (e) {
    console.log('   (sem acesso aos membros)');
  }
  
  // Criar mapa de membros por nome
  const memberMap = new Map();
  for (const m of members) {
    memberMap.set(m.username, m);
    memberMap.set(m.name, m);
  }
  
  // Buscar commits para ter mais info
  console.log('📝 Buscando commits recentes...');
  const commits = await getAllPages(`/projects/${projectEncoded}/repository/commits?per_page=100`);
  
  // Mapear emails para usernames via commits
  const emailToUser = new Map();
  for (const commit of commits) {
    if (commit.author_email && commit.author_name) {
      emailToUser.set(commit.author_email, commit.author_name);
    }
  }
  
  // Buscar usuários pelo nome para obter avatar
  const contributorData = {};
  
  for (const c of contributors) {
    const name = c.name;
    const email = c.email;
    
    process.stdout.write(`\r🔄 Processando: ${name.substring(0, 40).padEnd(40)}`);
    
    // Tentar encontrar o usuário
    let avatar = null;
    let url = `https://gitlab.com/${PROJECT_PATH}`;
    let username = name;
    
    // Verificar se temos nos membros
    if (memberMap.has(name)) {
      const member = memberMap.get(name);
      avatar = member.avatar_url;
      url = member.web_url;
      username = member.username || name;
    } else {
      // Tentar buscar usuário pelo email domain
      try {
        const users = await gitlabRequest(`/users?search=${encodeURIComponent(name)}`);
        if (users.length > 0) {
          const user = users[0];
          avatar = user.avatar_url;
          url = user.web_url;
          username = user.username || name;
        }
      } catch (e) {
        // Ignorar erro
      }
    }
    
    // Fallback para gravatar se não tiver avatar
    if (!avatar && email) {
      const crypto = require('crypto');
      const hash = crypto.createHash('md5').update(email.toLowerCase().trim()).digest('hex');
      avatar = `https://www.gravatar.com/avatar/${hash}?d=identicon&s=100`;
    }
    
    contributorData[name] = {
      id: name,
      username: username,
      avatar: avatar || `https://gitlab.com/uploads/-/system/user/avatar/0/avatar.png`,
      url: url,
      commits: c.commits,
      additions: c.additions || 0,
      deletions: c.deletions || 0,
      email: email
    };
    
    await new Promise(r => setTimeout(r, 100));
  }
  
  console.log('\n✅ Coleta finalizada!');
  
  // Construir nós
  const nodes = Object.values(contributorData).map(c => ({
    id: c.id,
    username: c.username,
    avatar: c.avatar,
    url: c.url,
    commits: c.commits,
    additions: c.additions,
    deletions: c.deletions
  }));
  
  // Construir arestas - todos contribuem no mesmo repo, então todos conectados
  // Peso baseado em similaridade de contribuição
  const edges = [];
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      edges.push({
        source: nodes[i].id,
        target: nodes[j].id,
        weight: 1,
        repos: [project.name]
      });
    }
  }
  
  const graphData = {
    nodes,
    edges,
    metadata: {
      project: project.name,
      projectPath: PROJECT_PATH,
      platform: 'GitLab',
      totalContributors: nodes.length,
      totalConnections: edges.length,
      minedAt: new Date().toISOString()
    }
  };
  
  // Salvar
  const outputPath = path.join(__dirname, 'graph-data.json');
  fs.writeFileSync(outputPath, JSON.stringify(graphData, null, 2));
  
  console.log(`\n📊 Estatísticas:`);
  console.log(`   - Contribuidores: ${nodes.length}`);
  console.log(`   - Conexões: ${edges.length}`);
  console.log(`\n💾 Dados salvos em: ${outputPath}`);
}

mine().catch(err => {
  console.error('\n❌ Erro:', err.message);
  process.exit(1);
});
