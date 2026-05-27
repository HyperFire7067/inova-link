# INOVA LINK MVC

Versao convertida do prototipo React/TypeScript para uma estrutura parecida com o projeto `mvc-tarefas`: Node.js, Express, EJS, controller, rotas, model, CSS publico e script SQL.

## Como executar

1. Instale as dependencias:

```bash
npm install
```

2. O arquivo `.env` ja vem configurado para MySQL local:

```env
APP_PORT=3000
DB_HOST=127.0.0.1
DB_USER=root
DB_PASSWORD=@ITB123456
DB_NAME=inova_link
DB_PORT=3306
```

Se o seu MySQL usa outro usuario, ajuste `DB_USER` tambem.

3. Crie o banco com `config/script_bd.sql`.

4. Inicie a aplicacao:

```bash
npm start
```

Se o banco nao estiver configurado, as telas continuam abrindo com dados de demonstracao.

## Verificacao

```bash
npm run check
```

Esse comando valida a sintaxe dos arquivos JavaScript principais.
