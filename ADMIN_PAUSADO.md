# Painel administrativo pausado

O painel continua no repositório em `src/pages/Admin.tsx`, `src/pages/AdminLogin.tsx` e `src/pages/AdminDashboard.tsx`, com o cliente Supabase em `src/lib/supabase.ts`.

Atualmente `src/App.tsx` não importa o painel e `vercel.json` não publica `/admin`. Assim, o código administrativo não entra no JavaScript servido aos visitantes e `/admin` retorna 404.

Para reativar, revisar autenticação e permissões do Supabase, integrações de pagamento e variáveis de ambiente; depois restaurar a importação dinâmica do painel em `src/App.tsx` e a regra de rewrite de `/admin` em `vercel.json`. Validar login, operações do painel e build antes de publicar.
