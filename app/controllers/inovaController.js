const { validationResult } = require("express-validator");
const moment = require("moment");
const { inovaModel } = require("../models/inovaModel");

moment.locale("pt-br");

const cargos = [
  "Analista", "Assistente", "Coordenador", "Especialista", "Gerente",
  "Diretor", "Estagiario", "Trainee", "Consultor", "Supervisor"
];

const setores = [
  "Recursos Humanos", "Comercial", "TI", "Marketing", "Financeiro",
  "Operacoes", "Gestao", "Juridico", "Atendimento", "Produto"
];

const niveisAcesso = [
  { id: "colaborador", label: "Colaborador", desc: "Acesso padrao as funcionalidades da plataforma" },
  { id: "gestor", label: "Gestor", desc: "Gerenciamento de equipes e avaliacoes" },
  { id: "admin", label: "Administrador", desc: "Acesso total e configuracoes do sistema" }
];

const categoriasComunicados = ["Todos", "RH", "Comercial", "TI", "Gestao", "Financeiro", "Operacoes"];

const motivosExclusao = [
  "Nao uso mais a plataforma",
  "Encontrei uma alternativa melhor",
  "Muitas notificacoes ou e-mails",
  "Problemas de desempenho",
  "Falta de recursos necessarios",
  "Preocupacoes com privacidade",
  "Mudanca de empresa",
  "Outro motivo"
];

const mensagens = {
  cadastro_ok: { tipo: "sucesso", texto: "Conta criada com sucesso. Entre para continuar." },
  login_ok: { tipo: "sucesso", texto: "Acesso confirmado. Bem-vindo a plataforma." },
  comunicado_ok: { tipo: "sucesso", texto: "Comunicado publicado." },
  mensagem_ok: { tipo: "sucesso", texto: "Mensagem enviada." },
  feedback_ok: { tipo: "sucesso", texto: "Feedback registrado." },
  config_ok: { tipo: "sucesso", texto: "Configuracoes salvas." },
  conta_atualizada: { tipo: "sucesso", texto: "Solicitacao registrada para sua conta." },
  exclusao_ok: { tipo: "sucesso", texto: "Solicitacao de exclusao registrada." }
};

function errosValidacao(req) {
  return validationResult(req).array().map((erro) => ({
    campo: erro.path,
    mensagem: erro.msg
  }));
}

function valoresAntigos(req) {
  return Object.assign({}, req.body);
}

const inovaController = {
  prepararLocais: (req, res, next) => {
    res.locals.moment = moment;
    res.locals.currentPath = req.path;
    res.locals.query = req.query;
    res.locals.flash = mensagens[req.query.msg] || null;
    next();
  },

  home: async (req, res) => {
    const dados = await inovaModel.getHome();
    res.render("pages/home", { titulo: "Inova Link", dados });
  },

  loginForm: (req, res) => {
    res.render("pages/login", {
      titulo: "Login - Inova Link",
      step: req.query.step === "2fa" ? "2fa" : "login",
      old: { email: req.query.email || "" },
      errors: []
    });
  },

  login: (req, res) => {
    const errors = errosValidacao(req);

    if (errors.length) {
      return res.status(422).render("pages/login", {
        titulo: "Login - Inova Link",
        step: "login",
        old: valoresAntigos(req),
        errors
      });
    }

    res.render("pages/login", {
      titulo: "Verificacao - Inova Link",
      step: "2fa",
      old: valoresAntigos(req),
      errors: [],
      avisoCodigo: "Codigo de demonstracao: use qualquer sequencia com 6 numeros."
    });
  },

  login2fa: (req, res) => {
    const errors = errosValidacao(req);

    if (errors.length) {
      return res.status(422).render("pages/login", {
        titulo: "Verificacao - Inova Link",
        step: "2fa",
        old: valoresAntigos(req),
        errors
      });
    }

    res.redirect("/app?msg=login_ok");
  },

  cadastroForm: (req, res) => {
    res.render("pages/cadastro", {
      titulo: "Cadastro - Inova Link",
      cargos,
      setores,
      niveisAcesso,
      old: { nivelAcesso: "colaborador" },
      errors: []
    });
  },

  cadastro: async (req, res) => {
    const errors = errosValidacao(req);

    if (errors.length) {
      return res.status(422).render("pages/cadastro", {
        titulo: "Cadastro - Inova Link",
        cargos,
        setores,
        niveisAcesso,
        old: valoresAntigos(req),
        errors
      });
    }

    await inovaModel.createUsuario(req.body);
    res.redirect("/login?msg=cadastro_ok");
  },

  dashboard: async (req, res) => {
    const dados = await inovaModel.getDashboard();
    res.render("pages/dashboard", { titulo: "Dashboard - Inova Link", active: "/app", dados });
  },

  comunicados: async (req, res) => {
    const filtro = {
      categoria: req.query.categoria || "Todos",
      busca: req.query.busca || ""
    };
    const comunicados = await inovaModel.findComunicados(filtro);

    res.render("pages/comunicados", {
      titulo: "Comunicados - Inova Link",
      active: "/app/comunicados",
      comunicados,
      categorias: categoriasComunicados,
      filtro,
      errors: [],
      old: {}
    });
  },

  salvarComunicado: async (req, res) => {
    const errors = errosValidacao(req);
    const filtro = { categoria: "Todos", busca: "" };

    if (errors.length) {
      const comunicados = await inovaModel.findComunicados(filtro);
      return res.status(422).render("pages/comunicados", {
        titulo: "Comunicados - Inova Link",
        active: "/app/comunicados",
        comunicados,
        categorias: categoriasComunicados,
        filtro,
        errors,
        old: valoresAntigos(req)
      });
    }

    await inovaModel.createComunicado(req.body);
    res.redirect("/app/comunicados?msg=comunicado_ok");
  },

  chat: async (req, res) => {
    const dados = await inovaModel.getChat(req.query.canal || 1);
    res.render("pages/chat", { titulo: "Chat - Inova Link", active: "/app/chat", dados, errors: [] });
  },

  enviarMensagem: async (req, res) => {
    const errors = errosValidacao(req);
    const canal = req.body.canalId || 1;

    if (errors.length) {
      const dados = await inovaModel.getChat(canal);
      return res.status(422).render("pages/chat", { titulo: "Chat - Inova Link", active: "/app/chat", dados, errors });
    }

    await inovaModel.createMensagem(req.body);
    res.redirect(`/app/chat?canal=${canal}&msg=mensagem_ok`);
  },

  feedback: async (req, res) => {
    const dados = await inovaModel.getFeedback();
    res.render("pages/feedback", { titulo: "Feedback - Inova Link", active: "/app/feedback", dados, errors: [], old: {} });
  },

  enviarFeedback: async (req, res) => {
    const errors = errosValidacao(req);

    if (errors.length) {
      const dados = await inovaModel.getFeedback();
      return res.status(422).render("pages/feedback", { titulo: "Feedback - Inova Link", active: "/app/feedback", dados, errors, old: valoresAntigos(req) });
    }

    await inovaModel.createFeedback(req.body);
    res.redirect("/app/feedback?msg=feedback_ok");
  },

  reconhecimento: async (req, res) => {
    const dados = await inovaModel.getReconhecimento();
    res.render("pages/reconhecimento", { titulo: "Reconhecimento - Inova Link", active: "/app/reconhecimento", dados });
  },

  universidade: async (req, res) => {
    const filtro = {
      categoria: req.query.categoria || "Todos",
      busca: req.query.busca || "",
      aba: req.query.aba || "catalogo"
    };
    const dados = await inovaModel.getUniversidade(filtro);
    res.render("pages/universidade", { titulo: "Universidade - Inova Link", active: "/app/universidade", dados, filtro });
  },

  perfil: async (req, res) => {
    const perfil = await inovaModel.getPerfil();
    res.render("pages/perfil", { titulo: "Perfil - Inova Link", active: "/app/perfil", perfil });
  },

  configuracoes: async (req, res) => {
    const dados = await inovaModel.getConfiguracoes();
    res.render("pages/configuracoes", { titulo: "Configuracoes - Inova Link", active: "/app/configuracoes", dados });
  },

  salvarConfiguracoes: async (req, res) => {
    await inovaModel.saveConfiguracoes(req.body);
    res.redirect("/app/configuracoes?msg=config_ok");
  },

  exclusaoContaForm: (req, res) => {
    res.render("pages/exclusao-conta", {
      titulo: "Exclusao de Conta - Inova Link",
      motivos: motivosExclusao,
      old: {},
      errors: []
    });
  },

  solicitarExclusao: async (req, res) => {
    const errors = errosValidacao(req);

    if (req.body.opcao === "excluir") {
      if (!req.body.senhaConfirmacao) errors.push({ campo: "senhaConfirmacao", mensagem: "Digite a senha para confirmar." });
      if (!req.body.confirmacao) errors.push({ campo: "confirmacao", mensagem: "Confirme que entende as consequencias." });
    }

    if (errors.length) {
      return res.status(422).render("pages/exclusao-conta", {
        titulo: "Exclusao de Conta - Inova Link",
        motivos: motivosExclusao,
        old: valoresAntigos(req),
        errors
      });
    }

    await inovaModel.solicitarExclusao(req.body);
    res.redirect(req.body.opcao === "excluir" ? "/?msg=exclusao_ok" : "/app/configuracoes?msg=conta_atualizada");
  },

  notFound: (req, res) => {
    res.status(404).render("pages/404", { titulo: "Pagina nao encontrada - Inova Link" });
  }
};

module.exports = { inovaController };
