const pool = require("../../config/pool_conexoes");

const demo = {
  modulos: [
    { titulo: "Comunicados", descricao: "Portal interno de noticias corporativas com segmentacao por equipes.", cor: "#CD5B51" },
    { titulo: "Chat Corporativo", descricao: "Mensagens por canal e conversas diretas entre colaboradores.", cor: "#F3A36B" },
    { titulo: "Feedback Continuo", descricao: "Avaliacoes estruturadas, metas individuais e graficos de desempenho.", cor: "#554865" },
    { titulo: "Universidade Corporativa", descricao: "Cursos internos, certificados e trilhas de aprendizagem.", cor: "#CD5B51" },
    { titulo: "Reconhecimento", descricao: "Rankings, badges e destaques do mes para engajamento interno.", cor: "#F3A36B" },
    { titulo: "Gestao de Equipes", descricao: "Perfis profissionais e historico de atividades por departamento.", cor: "#554865" }
  ],
  estatisticas: [
    { valor: "12.400+", rotulo: "Colaboradores ativos" },
    { valor: "98%", rotulo: "Taxa de adocao" },
    { valor: "3.2x", rotulo: "Mais engajamento" },
    { valor: "40h", rotulo: "Economizadas por mes" }
  ],
  beneficios: [
    { titulo: "Comunicacao centralizada", descricao: "Um unico hub para comunicados, evitando informacoes dispersas em e-mails e grupos." },
    { titulo: "Seguranca corporativa", descricao: "Autenticacao em dois fatores, logs de acesso e controle por setor." },
    { titulo: "Acesso multiplataforma", descricao: "Funciona em qualquer dispositivo, navegador e sistema operacional." },
    { titulo: "Analytics integrado", descricao: "Dashboards em tempo real com metricas de leitura, engajamento e desempenho." }
  ],
  depoimentos: [
    { nome: "Carla Medeiros", cargo: "Diretora de RH - Grupo Nordeste", texto: "A Inova Link transformou como nossa equipe de 800 pessoas se comunica. Os comunicados chegam a todos e ainda temos dados de leitura.", avatar: "CM" },
    { nome: "Rafael Souza", cargo: "CTO - TechSul Solucoes", texto: "Migramos do e-mail corporativo em duas semanas. A adocao foi rapida porque a plataforma e intuitiva.", avatar: "RS" },
    { nome: "Ana Cristina Leal", cargo: "Gerente de Operacoes - Viva Saude", texto: "O modulo de feedback eliminou avaliacoes semestrais engessadas. Agora o acompanhamento e continuo.", avatar: "AC" }
  ],
  engajamento: [
    { dia: "Seg", valor: 72 },
    { dia: "Ter", valor: 85 },
    { dia: "Qua", valor: 78 },
    { dia: "Qui", valor: 91 },
    { dia: "Sex", valor: 88 },
    { dia: "Sab", valor: 45 },
    { dia: "Dom", valor: 32 }
  ],
  metricas: [
    { rotulo: "Comunicados lidos", valor: "94%", detalhe: "+3% esta semana", cor: "#CD5B51" },
    { rotulo: "Colaboradores ativos", valor: "487", detalhe: "de 512 no total", cor: "#F3A36B" },
    { rotulo: "Cursos em andamento", valor: "23", detalhe: "6 concluidos hoje", cor: "#554865" },
    { rotulo: "Feedbacks enviados", valor: "38", detalhe: "neste mes", cor: "#7a6590" }
  ],
  comunicados: [
    { id: 1, titulo: "Ferias coletivas confirmadas - Julho 2026", autor: "Ana Beatriz Carvalho", setor: "RH", data: "27 mai 2026", categoria: "RH", tipo: "importante", fixado: true, conteudo: "Comunicamos que o periodo de ferias coletivas esta confirmado para os dias 14 a 28 de julho de 2026. Todos os colaboradores deverao organizar suas demandas com antecedencia. Gestores devem registrar as escalas de plantao ate 10 de junho no sistema.", reacoes: 47, comentarios: 12, lido: false, tag: "#rh #ferias" },
    { id: 2, titulo: "Meta comercial Q2 superada em 118%", autor: "Roberto Nascimento", setor: "Comercial", data: "26 mai 2026", categoria: "Comercial", tipo: "sucesso", fixado: false, conteudo: "A equipe comercial encerrou o segundo trimestre com 118% da meta atingida. Detalhes sobre bonificacoes serao enviados individualmente pelos gestores.", reacoes: 134, comentarios: 28, lido: false, tag: "#comercial #meta" },
    { id: 3, titulo: "Atualizacao da politica de home office", autor: "Departamento de RH", setor: "RH", data: "24 mai 2026", categoria: "RH", tipo: "info", fixado: false, conteudo: "A partir de 1 de junho, o modelo hibrido sera revisado. Colaboradores poderao trabalhar remotamente ate 3 dias por semana, com presenca obrigatoria as tercas e quintas.", reacoes: 89, comentarios: 34, lido: true, tag: "#rh #homeoffice" },
    { id: 4, titulo: "Manutencao programada dos servidores - 31/mai", autor: "Equipe de TI", setor: "TI", data: "23 mai 2026", categoria: "TI", tipo: "alerta", fixado: false, conteudo: "Havera manutencao preventiva nos servidores no dia 31 de maio, das 22h as 02h. Durante este periodo, os sistemas internos estarao indisponiveis.", reacoes: 15, comentarios: 5, lido: true, tag: "#ti #manutencao" },
    { id: 5, titulo: "Novo processo de onboarding aprovado", autor: "Carla Mendes", setor: "Gestao", data: "21 mai 2026", categoria: "Gestao", tipo: "info", fixado: false, conteudo: "O novo programa de integracao para colaboradores entra em vigor em junho com trilha de aprendizagem, mentoria e checklist digital.", reacoes: 62, comentarios: 9, lido: true, tag: "#gestao #onboarding" }
  ],
  mensagensRecentes: [
    { nome: "Camila Torres", avatar: "CT", texto: "Oi! Pode revisar o relatorio ate amanha?", tempo: "ha 10min", online: true },
    { nome: "Rafael Lima", avatar: "RL", texto: "Reuniao confirmada para quinta as 14h.", tempo: "ha 35min", online: true },
    { nome: "Beatriz Costa", avatar: "BC", texto: "Obrigada pelo feedback.", tempo: "ha 2h", online: false },
    { nome: "Equipe Comercial", avatar: "EC", texto: "Alguem viu o deck de vendas?", tempo: "ha 3h", online: false }
  ],
  eventos: [
    { titulo: "All Hands - Q3 2026", data: "Hoje, 15:00", tipo: "reuniao" },
    { titulo: "Prazo: Avaliacao de desempenho", data: "Amanha, 23:59", tipo: "prazo" },
    { titulo: "Webinar: Gestao agil na pratica", data: "Sex, 10:00", tipo: "evento" },
    { titulo: "Onboarding - Turma 08", data: "Seg, 09:00", tipo: "treinamento" }
  ],
  canais: [
    { id: 1, nome: "geral", tipo: "canal", unread: 3 },
    { id: 2, nome: "comercial", tipo: "canal", unread: 0 },
    { id: 3, nome: "rh-avisos", tipo: "canal", unread: 1 },
    { id: 4, nome: "ti-suporte", tipo: "canal", unread: 0 },
    { id: 5, nome: "projetos-q3", tipo: "canal", unread: 7 }
  ],
  dms: [
    { id: 10, nome: "Camila Torres", avatar: "CT", online: true, unread: 2 },
    { id: 11, nome: "Rafael Lima", avatar: "RL", online: true, unread: 0 },
    { id: 12, nome: "Beatriz Costa", avatar: "BC", online: false, unread: 0 },
    { id: 13, nome: "Pedro Moreira", avatar: "PM", online: false, unread: 0 }
  ],
  mensagens: {
    1: [
      { id: 1, autor: "Camila Torres", avatar: "CT", texto: "Bom dia a todos! Reuniao do all hands hoje as 15h.", hora: "08:03" },
      { id: 2, autor: "Rafael Lima", avatar: "RL", texto: "Confirmado. Alguem sabe se havera gravacao?", hora: "08:07" },
      { id: 3, autor: "Beatriz Costa", avatar: "BC", texto: "Sim, vou gravar e deixar na Universidade.", hora: "08:09" },
      { id: 4, autor: "Voce", avatar: "MA", texto: "Perfeito, obrigado Beatriz.", hora: "08:10", proprio: true },
      { id: 5, autor: "Pedro Moreira", avatar: "PM", texto: "Pessoal, alguem pode enviar o link da reuniao?", hora: "08:15" },
      { id: 6, autor: "Camila Torres", avatar: "CT", texto: "Claro: meet.inovalink.com.br/allhands-q3 - senha INOVA2026", hora: "08:16" }
    ],
    2: [
      { id: 1, autor: "Rafael Lima", avatar: "RL", texto: "Time, fechamos mais 3 contratos esta semana.", hora: "09:30" },
      { id: 2, autor: "Camila Torres", avatar: "CT", texto: "Excelente. Qual regiao?", hora: "09:31" },
      { id: 3, autor: "Rafael Lima", avatar: "RL", texto: "Sul, Nordeste e Centro-Oeste. Pipeline esta aquecido.", hora: "09:33" }
    ],
    3: [
      { id: 1, autor: "Departamento RH", avatar: "RH", texto: "Lembrete: avaliacoes de desempenho vencem amanha as 23h59.", hora: "07:00" }
    ],
    4: [
      { id: 1, autor: "Equipe TI", avatar: "TI", texto: "Manutencao programada para 31/mai as 22h.", hora: "10:00" }
    ],
    5: [
      { id: 1, autor: "Pedro Moreira", avatar: "PM", texto: "Atualizei o roadmap do Q3. Confiram.", hora: "11:20" }
    ],
    10: [
      { id: 1, autor: "Camila Torres", avatar: "CT", texto: "Marcos, tudo bem? Conseguiu revisar o relatorio?", hora: "14:30" },
      { id: 2, autor: "Voce", avatar: "MA", texto: "Sim, terminei hoje de manha e ja enviei por e-mail.", hora: "14:32", proprio: true }
    ]
  },
  competencias: [
    { nome: "Comunicacao", valor: 85 },
    { nome: "Lideranca", valor: 72 },
    { nome: "Proatividade", valor: 90 },
    { nome: "Tecnico", valor: 88 },
    { nome: "Colaboracao", valor: 78 },
    { nome: "Inovacao", valor: 65 }
  ],
  evolucao: [
    { periodo: "Q3 2025", nota: 7.2 },
    { periodo: "Q4 2025", nota: 7.8 },
    { periodo: "Q1 2026", nota: 8.1 },
    { periodo: "Q2 2026", nota: 8.7 }
  ],
  feedbacks: [
    { id: 1, tipo: "recebido", de: "Camila Torres", avatar: "CT", data: "15 mai 2026", categoria: "Lideranca", texto: "Marcos demonstrou excelente capacidade de articulacao entre as equipes durante o projeto de onboarding.", nota: 4.5 },
    { id: 2, tipo: "recebido", de: "Roberto Nascimento", avatar: "RN", data: "03 mai 2026", categoria: "Proatividade", texto: "Antecipou problemas no fluxo de aprovacao e propos uma solucao antes do gargalo crescer.", nota: 5 },
    { id: 3, tipo: "enviado", de: "Para: Rafael Lima", avatar: "RL", data: "28 abr 2026", categoria: "Comunicacao", texto: "Rafael melhorou significativamente a clareza dos reportes semanais.", nota: 4 }
  ],
  metas: [
    { id: 1, titulo: "Completar trilha de lideranca", prazo: "30 jun 2026", progresso: 65, status: "em_andamento" },
    { id: 2, titulo: "Reduzir turnover da area em 10%", prazo: "31 dez 2026", progresso: 30, status: "em_andamento" },
    { id: 3, titulo: "Implementar novo processo de onboarding", prazo: "01 jun 2026", progresso: 100, status: "concluido" },
    { id: 4, titulo: "Certificacao em People Analytics", prazo: "30 set 2026", progresso: 15, status: "em_andamento" }
  ],
  cursos: [
    { id: 1, titulo: "Lideranca Situacional na Pratica", categoria: "Lideranca", professor: "Dra. Fernanda Rocha", duracao: "6h 30min", alunos: 284, nota: 4.8, progresso: 65, imagem: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=220&fit=crop&auto=format", certificado: false },
    { id: 2, titulo: "Comunicacao Nao-Violenta no Trabalho", categoria: "Soft Skills", professor: "Prof. Carlos Menezes", duracao: "4h 15min", alunos: 512, nota: 4.9, progresso: 100, imagem: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=220&fit=crop&auto=format", certificado: true },
    { id: 3, titulo: "Excel Avancado para Gestores", categoria: "Tecnico", professor: "Ana Paula Dias", duracao: "8h 00min", alunos: 431, nota: 4.7, progresso: 0, imagem: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=220&fit=crop&auto=format", certificado: false },
    { id: 4, titulo: "LGPD e Protecao de Dados Corporativos", categoria: "Compliance", professor: "Dr. Rodrigo Pinheiro", duracao: "3h 45min", alunos: 678, nota: 4.6, progresso: 0, imagem: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=400&h=220&fit=crop&auto=format", certificado: false },
    { id: 5, titulo: "Gestao Agil com OKRs", categoria: "Lideranca", professor: "Mariana Lima", duracao: "5h 20min", alunos: 198, nota: 4.9, progresso: 30, imagem: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=220&fit=crop&auto=format", certificado: false },
    { id: 6, titulo: "Onboarding Acelerado - Trilha RH", categoria: "Onboarding", professor: "Equipe Inova Link", duracao: "2h 00min", alunos: 1043, nota: 4.5, progresso: 100, imagem: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&h=220&fit=crop&auto=format", certificado: true }
  ],
  ranking: [
    { pos: 1, nome: "Camila Torres", setor: "Comercial", avatar: "CT", pontos: 2840, badges: 12, tendencia: "+180" },
    { pos: 2, nome: "Rafael Lima", setor: "Comercial", avatar: "RL", pontos: 2510, badges: 9, tendencia: "+95" },
    { pos: 3, nome: "Beatriz Costa", setor: "TI", avatar: "BC", pontos: 2390, badges: 11, tendencia: "+120" },
    { pos: 4, nome: "Marcos Almeida", setor: "RH", avatar: "MA", pontos: 2190, badges: 8, tendencia: "+75", eu: true },
    { pos: 5, nome: "Pedro Moreira", setor: "Gestao", avatar: "PM", pontos: 1980, badges: 7, tendencia: "+60" }
  ],
  badges: [
    { nome: "Pioneiro", descricao: "Primeiro a usar um novo modulo", simbolo: "P", cor: "#F3A36B", conquistado: true },
    { nome: "Educador", descricao: "Publicou 5 conteudos na Universidade", simbolo: "E", cor: "#554865", conquistado: true },
    { nome: "Conector", descricao: "Mencionado em 20 feedbacks positivos", simbolo: "C", cor: "#CD5B51", conquistado: true },
    { nome: "Mentor", descricao: "Orientou 5 colaboradores no onboarding", simbolo: "M", cor: "#554865", conquistado: false }
  ],
  destaques: [
    { nome: "Camila Torres", avatar: "CT", setor: "Comercial", motivo: "Superou a meta do Q2 em 118% e liderou a expansao para 3 novas regioes.", curtidas: 48 },
    { nome: "Beatriz Costa", avatar: "BC", setor: "TI", motivo: "Automatizou o processo de deploy e reduziu o tempo de release em 60%.", curtidas: 37 },
    { nome: "Rafael Lima", avatar: "RL", setor: "Comercial", motivo: "Fechou o maior contrato da historia da empresa.", curtidas: 62 }
  ],
  aniversariantes: [
    { nome: "Lucia Prado", data: "Hoje", avatar: "LP" },
    { nome: "Thiago Melo", data: "Amanha", avatar: "TM" },
    { nome: "Sandra Veiga", data: "30 mai", avatar: "SV" }
  ],
  perfil: {
    nome: "Marcos Almeida",
    avatar: "MA",
    cargo: "Gerente de RH",
    empresa: "Inova Link",
    local: "Sao Paulo, SP",
    email: "marcos.almeida@inovalink.com.br",
    telefone: "+55 (11) 98765-4321",
    regime: "Hibrido",
    desde: "Mar 2021",
    sobre: "Gerente de RH com 8 anos de experiencia em empresas de tecnologia e servicos. Especialista em desenvolvimento organizacional, people analytics e processos de talent acquisition.",
    habilidades: ["Gestao de Pessoas", "LGPD", "People Analytics", "Recrutamento", "Desenvolvimento Organizacional", "Comunicacao Corporativa", "Treinamento e Desenvolvimento", "OKRs"],
    certificados: [
      { titulo: "Comunicacao Nao-Violenta no Trabalho", emissor: "Universidade Inova Link", data: "Mai 2026" },
      { titulo: "Onboarding Acelerado - Trilha RH", emissor: "Universidade Inova Link", data: "Mar 2026" }
    ],
    historico: [
      { tipo: "curso", texto: "Concluiu Comunicacao Nao-Violenta no Trabalho", data: "22 mai 2026", cor: "#554865" },
      { tipo: "feedback", texto: "Recebeu feedback de Camila Torres - Lideranca", data: "15 mai 2026", cor: "#CD5B51" },
      { tipo: "reconhecimento", texto: "Recebeu badge Conector pela equipe", data: "10 mai 2026", cor: "#F3A36B" },
      { tipo: "meta", texto: "Meta Novo processo de onboarding concluida", data: "01 jun 2026", cor: "#4ade80" }
    ]
  },
  logs: [
    { acao: "Login realizado", dispositivo: "Chrome - macOS", local: "Sao Paulo, SP", data: "27 mai 2026 - 08:01" },
    { acao: "Perfil atualizado", dispositivo: "Chrome - macOS", local: "Sao Paulo, SP", data: "23 mai 2026 - 14:32" },
    { acao: "Senha alterada", dispositivo: "Safari - iOS", local: "Sao Paulo, SP", data: "15 mai 2026 - 19:10" }
  ],
  notificacoes: [
    { chave: "comunicados", titulo: "Novos comunicados", descricao: "Avisos quando houver publicacoes na sua area", ativo: true },
    { chave: "chat", titulo: "Mensagens diretas", descricao: "Notificacoes de novas mensagens no chat", ativo: true },
    { chave: "feedback", titulo: "Feedbacks recebidos", descricao: "Quando alguem enviar um feedback para voce", ativo: true },
    { chave: "metas", titulo: "Prazos de metas", descricao: "Lembretes 3 dias antes do vencimento", ativo: false },
    { chave: "reconhecimento", titulo: "Reconhecimentos", descricao: "Badges, curtidas e destaques do mes", ativo: true }
  ]
};

function normalizar(valor) {
  return String(valor || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function filtrar(lista, busca, campos) {
  const termo = normalizar(busca);
  if (!termo) return lista;

  return lista.filter((item) => campos.some((campo) => normalizar(item[campo]).includes(termo)));
}

async function consultar(sql, params, fallback) {
  try {
    const [linhas] = await pool.query(sql, params);
    return linhas;
  } catch (erro) {
    console.log("Usando dados de demonstracao:", erro.message);
    return typeof fallback === "function" ? fallback() : fallback;
  }
}

async function executar(sql, params) {
  try {
    const [resultado] = await pool.query(sql, params);
    return resultado;
  } catch (erro) {
    console.log("Operacao nao gravada no banco:", erro.message);
    return { affectedRows: 0, warning: erro.message };
  }
}

const inovaModel = {
  getHome: async () => ({
    modulos: demo.modulos,
    estatisticas: demo.estatisticas,
    beneficios: demo.beneficios,
    depoimentos: demo.depoimentos
  }),

  getDashboard: async () => ({
    metricas: demo.metricas,
    engajamento: demo.engajamento,
    mensagens: demo.mensagensRecentes,
    eventos: demo.eventos,
    comunicados: await inovaModel.findComunicados({ limite: 4 })
  }),

  findComunicados: async ({ categoria = "Todos", busca = "", limite = null } = {}) => {
    const fallback = () => {
      let lista = demo.comunicados;
      if (categoria !== "Todos") lista = lista.filter((item) => item.categoria === categoria);
      lista = filtrar(lista, busca, ["titulo", "setor", "autor", "conteudo"]);
      return limite ? lista.slice(0, limite) : lista;
    };

    const filtros = ["status_comunicado = 1"];
    const params = [];

    if (categoria !== "Todos") {
      filtros.push("categoria_comunicado = ?");
      params.push(categoria);
    }

    if (busca) {
      filtros.push("(titulo_comunicado like ? or setor_comunicado like ? or conteudo_comunicado like ?)");
      params.push(`%${busca}%`, `%${busca}%`, `%${busca}%`);
    }

    let sql = "select id_comunicado as id, titulo_comunicado as titulo, autor_comunicado as autor, setor_comunicado as setor, date_format(data_comunicado, '%d/%m/%Y') as data, categoria_comunicado as categoria, tipo_comunicado as tipo, fixado_comunicado as fixado, conteudo_comunicado as conteudo, reacoes_comunicado as reacoes, comentarios_comunicado as comentarios, lido_comunicado as lido, tag_comunicado as tag from comunicados where " + filtros.join(" and ") + " order by fixado_comunicado desc, data_comunicado desc";

    if (limite) {
      sql += " limit ?";
      params.push(Number(limite));
    }

    return consultar(sql, params, fallback);
  },

  createComunicado: async (dados) => executar(
    "insert into comunicados(titulo_comunicado, autor_comunicado, setor_comunicado, categoria_comunicado, tipo_comunicado, conteudo_comunicado, tag_comunicado, fixado_comunicado) values(?,?,?,?,?,?,?,?)",
    [dados.titulo, dados.autor, dados.setor, dados.categoria, dados.tipo, dados.conteudo, dados.tag || "", dados.fixado ? 1 : 0]
  ),

  getChat: async (canalId = 1) => {
    const id = Number(canalId) || 1;
    const fallbackMensagens = demo.mensagens[id] || [];
    return {
      canalAtivo: id,
      canais: demo.canais,
      dms: demo.dms,
      mensagens: await consultar(
        "select id_mensagem as id, autor_mensagem as autor, avatar_mensagem as avatar, texto_mensagem as texto, hora_mensagem as hora, proprio_mensagem as proprio from mensagens where canal_id = ? and status_mensagem = 1 order by id_mensagem",
        [id],
        fallbackMensagens
      )
    };
  },

  createMensagem: async (dados) => executar(
    "insert into mensagens(canal_id, autor_mensagem, avatar_mensagem, texto_mensagem, hora_mensagem, proprio_mensagem) values(?,?,?,?,date_format(now(), '%H:%i'),1)",
    [Number(dados.canalId) || 1, "Voce", "MA", dados.texto]
  ),

  getFeedback: async () => ({
    competencias: demo.competencias,
    evolucao: demo.evolucao,
    feedbacks: await consultar(
      "select id_feedback as id, tipo_feedback as tipo, autor_feedback as de, avatar_feedback as avatar, date_format(data_feedback, '%d/%m/%Y') as data, categoria_feedback as categoria, texto_feedback as texto, nota_feedback as nota from feedbacks where status_feedback = 1 order by data_feedback desc",
      [],
      demo.feedbacks
    ),
    metas: demo.metas
  }),

  createFeedback: async (dados) => executar(
    "insert into feedbacks(tipo_feedback, autor_feedback, avatar_feedback, categoria_feedback, texto_feedback, nota_feedback) values('enviado',?,?,?,?,?)",
    [dados.destinatario, dados.avatar || "IN", dados.categoria, dados.texto, Number(dados.nota) || 4]
  ),

  getUniversidade: async ({ categoria = "Todos", busca = "", aba = "catalogo" } = {}) => {
    const aplicarFiltrosCurso = (cursos) => {
      let lista = cursos;
      if (categoria !== "Todos") lista = lista.filter((item) => item.categoria === categoria);
      if (aba === "em_andamento") lista = lista.filter((item) => item.progresso > 0 && item.progresso < 100);
      if (aba === "certificados") lista = lista.filter((item) => item.certificado);
      return filtrar(lista, busca, ["titulo", "categoria", "professor"]);
    };

    const cursos = await consultar(
      "select id_curso as id, titulo_curso as titulo, categoria_curso as categoria, professor_curso as professor, duracao_curso as duracao, alunos_curso as alunos, nota_curso as nota, progresso_curso as progresso, imagem_curso as imagem, certificado_curso as certificado from cursos where status_curso = 1 order by id_curso",
      [],
      demo.cursos
    );

    return {
      cursos: aplicarFiltrosCurso(cursos),
      categorias: ["Todos", "Lideranca", "Tecnico", "Soft Skills", "Compliance", "Onboarding"]
    };
  },

  getReconhecimento: async () => ({
    ranking: demo.ranking,
    badges: demo.badges,
    destaques: demo.destaques,
    aniversariantes: demo.aniversariantes
  }),

  getPerfil: async () => demo.perfil,

  getConfiguracoes: async () => ({
    perfil: demo.perfil,
    logs: demo.logs,
    notificacoes: demo.notificacoes
  }),

  createUsuario: async (dados) => executar(
    "insert into usuarios(nome_usuario, email_usuario, senha_usuario, cargo_usuario, setor_usuario, nivel_acesso_usuario) values(?,?,?,?,?,?)",
    [dados.nomeCompleto, dados.email, dados.senha, dados.cargo, dados.setor, dados.nivelAcesso]
  ),

  saveConfiguracoes: async (dados) => executar(
    "insert into preferencias(usuario_email, notificacoes_json, atualizado_em) values(?,?,now()) on duplicate key update notificacoes_json = values(notificacoes_json), atualizado_em = now()",
    [demo.perfil.email, JSON.stringify(dados)]
  ),

  solicitarExclusao: async (dados) => executar(
    "insert into solicitacoes_exclusao(opcao_exclusao, motivo_exclusao, feedback_exclusao, confirmado_exclusao) values(?,?,?,?)",
    [dados.opcao, dados.motivo || "", dados.feedback || "", dados.confirmacao ? 1 : 0]
  )
};

module.exports = { inovaModel };
