
# PDM – Vercel Starter (sem programação)

Este projeto está pronto para publicar **gratuitamente** na Vercel.
Inclui:
- `/public/index.html` → a tua página (front‑end)
- `/api/lookup.js` → função serverless que chama a OpenAI (back‑end)

## Passos (muito simples)

### 1) Criar repositório no GitHub
1. Cria conta no GitHub (se ainda não tens).
2. Cria um repositório novo (ex.: `pdm-site`).
3. Clica em **Add file → Upload files** e **arrasta o conteúdo deste ZIP** (as pastas `public/` e `api/` e o `README.md`) para o GitHub.
4. Clica em **Commit changes**.

### 2) Ligar à Vercel (plano gratuito)
1. Cria conta em vercel.com (grátis).
2. Clica **New Project** → **Import Git Repository** → escolhe o repositório que acabaste de criar.
3. Antes de fazer Deploy, em **Environment Variables**, adiciona:
   - **Name:** `OPENAI_API_KEY`
   - **Value:** a tua chave da OpenAI
4. Clica **Deploy**. No final, terás um URL público (ex.: `https://pdm-site.vercel.app`).

### 3) Usar
- Abre o URL público.
- Preenche **Rua** e **Localidade** (Código Postal e Área são opcionais).
- Se não meteres **Área**, os resultados vêm como **multiplicadores** (ex.: `1.50 × área do terreno`).
- Vês **Encontrado/Não encontrado**, **Cor**, **Categoria**, **Parâmetros** e **Restrições**.

> A tua **API key** fica protegida como variável na Vercel (não aparece no front‑end).

---
