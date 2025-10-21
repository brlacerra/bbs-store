# BBS Store

Site Gerado apenas para propósitos acadêmicos, todos os direitos reservados a BBS. (O projeto possui imagens com direitos autorais).

Este repositório contém a aplicação BBS Store. Siga os passos abaixo para configurar o banco de dados e executar o projeto em ambiente local.

## Pré-requisitos

- Node.js e npm instalados
- XAMPP (para inicializar Apache e MySQL)
- MySQL Workbench
- Acesso local ao MySQL com:
  - usuário: `root`
  - senha: sem senha
  - porta: `3306`

## 1) Inicializar serviços (XAMPP)

1. Abra o XAMPP.
2. Inicie os módulos:
   - Apache
   - MySQL
3. Garanta que o MySQL está na porta 3306 e o usuário `root` não possui senha.

## 2) Configuração do Banco de Dados (MySQL)

Você pode criar o banco manualmente via MySQL Workbench ou qualquer cliente MySQL. No Workbench, abra uma aba de query e execute:

```sql
CREATE DATABASE bbs_store;
```

## 3) Importar dados via MySQL Workbench

1. No MySQL Workbench, vá em:
   - Server -> Data Import
2. Em “Import from disk”:
   - Selecione a opção: “Import from Dump Project Folder”
3. Em “Load Folder Contents”:
   - Selecione o diretório `DumpBBS` (localizado na raiz do projeto)
4. Em “Default Target Schema”, selecione ou informe `bbs_store`
5. Clique em “Start Import”
6. Aguarde a conclusão e verifique se as tabelas e dados foram importados corretamente.

## 4) Variáveis de ambiente (opcional, mas recomendado)

Crie um arquivo `.env` na raiz do projeto e ajuste conforme seu ambiente local:

```dotenv
# 1) Ajuste conforme seu ambiente local
DATABASE_URL="mysql://root:<SUA_SENHA>@localhost:3306/bbs_store"

# 2) URLs não são segredos, mas mantenha coerentes com seu ambiente
AUTH_URL="http://localhost:3000"
NEXTAUTH_URL="http://localhost:3000"

# 3) Gere um secret seguro e cole aqui
# macOS/Linux:
#   openssl rand -base64 32
# Node.js:
#   node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
AUTH_SECRET="<GERAR_E_COLOCAR_AQUI>"
NEXTAUTH_SECRET="${AUTH_SECRET}"
```

> Observação: se você alterar porta, usuário ou senha do MySQL, ajuste a string de conexão.

## 5) Instalação e execução da aplicação

Na raiz do projeto, execute:

```bash
npm install
npx prisma generate
npm run dev
```

Após iniciar, acesse a aplicação no endereço indicado pelo terminal (geralmente http://localhost:3000).

## Usuário Administrador

- E-mail: `admin@bbs-store.com`
- Senha: `admin123`

Recomendação: altere a senha após o primeiro login em qualquer ambiente acessível publicamente.

## Scripts úteis

- `npm run dev` — Inicia a aplicação em modo de desenvolvimento.
- `npx prisma generate` — Gera o cliente do Prisma com base no schema.
- (Opcional) `npx prisma studio` — Abre o Prisma Studio para inspecionar os dados (se disponível no projeto).

## Solução de Problemas

- Porta 3306 ocupada: ajuste a porta do MySQL no XAMPP ou finalize o processo que ocupa a porta.
- Erro de conexão do Prisma/MySQL:
  - Verifique se o MySQL está rodando.
  - Confirme a `DATABASE_URL` no `.env`.
  - Confirme que o schema `bbs_store` existe e que a importação do dump foi concluída.
- Importação falhou no Workbench:
  - Confirme que selecionou “Import from Dump Project Folder” e apontou para o diretório correto `DumpBBS`.
  - Verifique permissões do usuário `root` e a conexão com o servidor MySQL.
- `npx prisma generate` falha:
  - Verifique se há um `schema.prisma` válido.
  - Reinstale dependências (`npm install`) e tente novamente.

## Aviso Legal

Site Gerado apenas para propósitos acadêmicos, todos os direitos reservados a BBS. (O projeto possui imagens com direitos autorais).

Este projeto não deve ser utilizado com fins comerciais sem autorização da BBS. Respeite os direitos autorais de quaisquer imagens e conteúdos incluídos.
