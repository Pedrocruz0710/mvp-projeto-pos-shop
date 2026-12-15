# MVP Pós-Venda Shopping

Fundação da aplicação da Henry&Cruz Software.

Requer Node.js 24 ou superior e npm. Execute `npm install`, copie `.env.example` para `.env` se desejar mudar a porta e execute `npm run dev`. Acesse `http://localhost:3000/health` para verificar a disponibilidade. A variável `PORT` aceita um número inteiro entre 1 e 65535 e tem valor padrão 3000.

Comandos disponíveis:

- `npm run dev` inicia o servidor com recarga automática.
- `npm run build` compila o TypeScript e copia os arquivos da interface.
- `npm start` executa a versão compilada.
- `npm run typecheck` verifica os tipos.
- `npm test` compila e testa o endpoint.
- `npm audit --omit=dev` audita as dependências de produção.

## Estabelecimentos

As configurações fictícias ficam em `src/config/estabelecimentos.ts` no servidor. Os endereços de exemplo são `http://localhost:3000/e/loja-aurora` e `http://localhost:3000/e/loja-horizonte`. O exemplo `loja-inativa` retorna HTTP 404, assim como slugs desconhecidos. A página provisória apresenta o nome do estabelecimento.

Os identificadores de planilha e links de grupo são valores fictícios. Credenciais reais devem ser mantidas em variáveis de ambiente ou em um gerenciador de segredos no servidor, fora do repositório.
