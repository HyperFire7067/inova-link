var express = require("express");
var router = express.Router();
const { body } = require("express-validator");
const { inovaController } = require("../controllers/inovaController");

router.use(inovaController.prepararLocais);

router.get("/", inovaController.home);

router.get("/login", inovaController.loginForm);
router.post("/login", [
  body("email").isEmail().withMessage("Informe um e-mail corporativo valido."),
  body("senha").isLength({ min: 4 }).withMessage("Informe sua senha.")
], inovaController.login);
router.post("/login/2fa", [
  body("codigo").isLength({ min: 6, max: 6 }).withMessage("Digite o codigo de 6 numeros.")
], inovaController.login2fa);

router.get("/cadastro", inovaController.cadastroForm);
router.post("/cadastro", [
  body("nomeCompleto").trim().isLength({ min: 6 }).withMessage("Informe nome e sobrenome."),
  body("email").isEmail().withMessage("Informe um e-mail valido."),
  body("senha").isLength({ min: 8 }).withMessage("A senha deve ter no minimo 8 caracteres."),
  body("confirmSenha").custom((valor, { req }) => valor === req.body.senha).withMessage("As senhas nao coincidem."),
  body("cargo").notEmpty().withMessage("Selecione seu cargo."),
  body("setor").notEmpty().withMessage("Selecione seu setor."),
  body("nivelAcesso").isIn(["colaborador", "gestor", "admin"]).withMessage("Nivel de acesso invalido.")
], inovaController.cadastro);

router.get("/app", inovaController.dashboard);

router.get("/app/comunicados", inovaController.comunicados);
router.post("/app/comunicados", [
  body("titulo").trim().isLength({ min: 5 }).withMessage("Informe um titulo com pelo menos 5 caracteres."),
  body("autor").trim().notEmpty().withMessage("Informe o autor."),
  body("setor").trim().notEmpty().withMessage("Informe o setor."),
  body("categoria").trim().notEmpty().withMessage("Informe a categoria."),
  body("conteudo").trim().isLength({ min: 15 }).withMessage("Descreva o comunicado.")
], inovaController.salvarComunicado);

router.get("/app/chat", inovaController.chat);
router.post("/app/chat", [
  body("texto").trim().isLength({ min: 1 }).withMessage("Digite uma mensagem.")
], inovaController.enviarMensagem);

router.get("/app/feedback", inovaController.feedback);
router.post("/app/feedback", [
  body("destinatario").trim().notEmpty().withMessage("Informe o destinatario."),
  body("categoria").trim().notEmpty().withMessage("Informe a categoria."),
  body("texto").trim().isLength({ min: 15 }).withMessage("Escreva um feedback mais completo."),
  body("nota").isFloat({ min: 1, max: 5 }).withMessage("A nota deve estar entre 1 e 5.")
], inovaController.enviarFeedback);

router.get("/app/reconhecimento", inovaController.reconhecimento);
router.get("/app/universidade", inovaController.universidade);
router.get("/app/perfil", inovaController.perfil);
router.get("/app/configuracoes", inovaController.configuracoes);
router.post("/app/configuracoes", inovaController.salvarConfiguracoes);

router.get("/exclusao-conta", inovaController.exclusaoContaForm);
router.post("/exclusao-conta", [
  body("opcao").isIn(["pausar", "desativar", "excluir"]).withMessage("Escolha uma opcao para a conta.")
], inovaController.solicitarExclusao);

router.use(inovaController.notFound);

module.exports = router;
