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

As pastas de cadastro, configurações e integrações estão reservadas para as próximas etapas.
