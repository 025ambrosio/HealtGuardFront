# Como Fazer Deploy do HealthGuard na Vercel

Este guia mostra como colocar o HealthGuard no ar usando a Vercel, para que você possa acessar o app de qualquer lugar, incluindo seu celular.

## Por que Vercel?

A Vercel é ideal para este projeto porque:
- ✅ Deploy gratuito para aplicações frontend
- ✅ HTTPS automático (necessário para PWA)
- ✅ URL pública que funciona em qualquer dispositivo
- ✅ Deploy super rápido (menos de 2 minutos)

## Passo 1: Preparar o Projeto

Os arquivos de configuração já estão prontos:
- ✅ `vercel.json` - Configuração do deploy com rewrites para SPA
- ✅ `.vercelignore` - Arquivos que não serão enviados
- ✅ Build configurado para gerar PWA completo (manifest.json, sw.js, ícones)
- ✅ Arquivos PWA em `client/public/` para deploy automático

## Passo 2: Criar Conta na Vercel

1. Acesse [vercel.com](https://vercel.com)
2. Clique em "Sign Up"
3. Escolha "Continue with GitHub" (recomendado)
4. Autorize o acesso ao GitHub

## Passo 3: Fazer Deploy

### Opção A: Via Interface Web (Mais Fácil)

1. **Suba o projeto para o GitHub:**
   ```bash
   git add .
   git commit -m "Preparar para deploy na Vercel"
   git push origin main
   ```

2. **Importe no Vercel:**
   - Acesse [vercel.com/new](https://vercel.com/new)
   - Clique em "Import Git Repository"
   - Selecione seu repositório HealthGuard
   - Clique em "Import"

3. **Configure o Build:**
   - Framework Preset: `Other`
   - Build Command: `npm run build`
   - Output Directory: `dist/public`
   - Install Command: `npm install`
   
   **Nota:** O comando de build compila tanto o frontend (Vite) quanto o backend (Express).
   
4. **Adicione as variáveis de ambiente (opcional):**
   - Clique em "Environment Variables"
   - Adicione `VITE_API_BASE_URL` se você tiver um backend
   - Ou deixe vazio para usar o Demo Mode

5. **Clique em "Deploy"**

Pronto! Em 1-2 minutos seu app estará no ar.

### Opção B: Via CLI (Para Desenvolvedores)

1. **Instale a CLI da Vercel:**
   ```bash
   npm install -g vercel
   ```

2. **Faça login:**
   ```bash
   vercel login
   ```

3. **Faça o deploy:**
   ```bash
   vercel
   ```
   
   - Siga as instruções
   - Confirme as configurações
   - Aguarde o deploy

4. **Para deploy em produção:**
   ```bash
   vercel --prod
   ```

## Passo 4: Acessar no Celular

1. Após o deploy, você receberá uma URL como:
   ```
   https://healthguard-xyz123.vercel.app
   ```

2. **No celular:**
   - Abra o navegador (Chrome/Safari)
   - Digite a URL do seu app
   - O app carregará normalmente

3. **Instalar como PWA:**
   
   **No Android (Chrome):**
   - Abra o app no Chrome
   - Toque no menu (⋮)
   - Selecione "Adicionar à tela inicial"
   - Confirme
   
   **No iOS (Safari):**
   - Abra o app no Safari
   - Toque no botão Compartilhar (📤)
   - Role e toque em "Adicionar à Tela de Início"
   - Toque em "Adicionar"

Agora você tem um ícone na tela inicial que funciona como um app!

## Configurar API (Opcional)

Se você tiver um backend HealthGuard:

1. **Via Vercel Dashboard:**
   - Acesse seu projeto na Vercel
   - Vá em "Settings" → "Environment Variables"
   - Adicione: `VITE_API_BASE_URL` = `https://sua-api.com`
   - Clique em "Save"
   - Faça redeploy: "Deployments" → "..." → "Redeploy"

2. **Via App:**
   - Abra o app
   - Clique no ícone de Configurações (⚙️)
   - Digite a URL da sua API
   - Clique em "Save"

## Modo Demo

O app funciona perfeitamente sem backend:
- Clique em "Try Demo Mode" na tela inicial
- Usa dados realistas de exemplo
- Perfeito para testar e mostrar para outras pessoas

## Atualizações

Sempre que você fizer alterações no código:

1. **Commit as mudanças:**
   ```bash
   git add .
   git commit -m "Descrição das alterações"
   git push origin main
   ```

2. **Deploy automático:**
   - A Vercel detecta o push
   - Faz o build automaticamente
   - Atualiza o app em produção
   - Você recebe notificação por email

## Testar PWA

Para testar se o PWA está funcionando corretamente:

1. **No Chrome DevTools:**
   - Abra a URL do app
   - Pressione F12
   - Vá em "Application"
   - Verifique:
     - ✅ Service Worker está registrado
     - ✅ Manifest está carregado
     - ✅ Ícones estão disponíveis

2. **No celular:**
   - Abra o app
   - Ative modo avião
   - Recarregue a página
   - Deve funcionar offline (cache do service worker)

## Solução de Problemas

### Build falhou
- Verifique se todas as dependências estão no `package.json`
- Rode `npm install` localmente
- Teste `npm run build` localmente

### Service Worker não funciona
- HTTPS é obrigatório (Vercel fornece automaticamente)
- Verifique se `manifest.json` e `sw.js` estão em `dist/public/`
- Limpe o cache do navegador

### App não instala no celular
- Certifique-se que está usando HTTPS
- Verifique se o manifest.json está correto
- Tente em modo anônimo primeiro

### API não conecta
- Verifique a variável `VITE_API_BASE_URL`
- Certifique-se que o backend aceita CORS
- Use o modo Demo para testar se o problema é do frontend ou backend

## URLs Úteis

- Dashboard Vercel: https://vercel.com/dashboard
- Documentação: https://vercel.com/docs
- Status da Vercel: https://www.vercel-status.com

## Domínio Personalizado (Opcional)

Se você tem um domínio próprio:

1. Vá em "Settings" → "Domains"
2. Adicione seu domínio
3. Configure o DNS conforme instruções
4. Aguarde propagação (até 48h)

## Suporte

Se tiver problemas:
- Verifique os logs no dashboard da Vercel
- Consulte a documentação acima
- Teste localmente primeiro com `npm run build`

---

**Pronto!** Seu HealthGuard está agora disponível para o mundo inteiro! 🚀
