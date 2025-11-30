# 🆘 Troubleshooting - ArticleDown

## Problemas Comuns e Soluções

### 1. "Failed to load resource: net::ERR_BLOCKED_BY_CLIENT"

**Causa:** Bloqueio de extensões do navegador (ad-blockers, etc)

**Soluções:**
- [ ] Desativar ad-blockers para localhost
- [ ] Desativar extensões de privacidade
- [ ] Testar em navegador diferente
- [ ] Usar modo incógnito/privado

---

### 2. "CSP (Content Security Policy) violation"

**Causa:** Headers de segurança muito restritos

**Soluções:**
✅ **Já corrigido** no `server.py` v2
- Headers CSP relaxados para desenvolvimento
- CORS habilitado corretamente

Se continuar recebendo erros:
```bash
# Reiniciar servidor
Ctrl+C  # parar
python server.py  # iniciar novamente
```

---

### 3. "CORS Error" ao fazer download

**Causa:** Servidor não está enviando headers CORS

**Soluções:**
✅ **Já corrigido** no `server.py` v2

Se continuar:
```bash
# Verificar se server.py está usando a versão corrigida
cat server.py | grep "CORSRequestHandler"

# Se não estiver, atualizar arquivo
# Copiar novo server.py do projeto
```

---

### 4. Arquivo RIS não é reconhecido

**Causa:** Formato RIS inválido ou mal formatado

**Soluções:**
- [ ] Validar formato RIS: cada linha deve ser `TAG - valor`
- [ ] Verificar codificação: UTF-8
- [ ] Remover caracteres especiais se necessário
- [ ] Usar arquivo `exemplo.ris` para testar

**Exemplo de RIS válido:**
```ris
TY  - JOUR
TI  - Título do Artigo
AU  - Sobrenome, Nome
PY  - 2023
JO  - Journal Name
VL  - 45
IS  - 3
SP  - 234
EP  - 256
DO  - 10.1016/j.example
UR  - https://example.com/article
```

---

### 5. Login via CAFe não funciona

**Causa:** Está em localhost ou sem HTTPS

**Soluções:**
✅ **Esperado em desenvolvimento**
- Em localhost, login é **simulado** para testes
- Funciona normalmente em produção com HTTPS
- Testar com email fictício como: `seu.nome@instituicao.br`

**Em Produção (HTTPS real):**
1. Editar `cafe-auth.js`
2. Descomentar `redirectToCAFe()`
3. Configurar corretamente com IdP da RNP

---

### 6. Download de artigos falha com "net::ERR_BLOCKED_BY_CLIENT"

**Causa:** Site de origem bloqueando requisições cross-origin

**Soluções:**
- [ ] Se o artigo tem DOI, tentar via SciHub primeiro
- [ ] Fazer login via CAFe para acesso institucional
- [ ] Alguns sites bloqueiam downloads automatizados (normal)
- [ ] Tentar download manual acessando DOI/URL diretamente

---

### 7. Página branca/vazia no navegador

**Causa:** Erro de JavaScript ou arquivo HTML corrupto

**Soluções:**
```javascript
// Abrir Console do Navegador (F12)
// Ver mensagens de erro

// Fazer reload forçado
Ctrl + Shift + R  // Windows/Linux
Cmd + Shift + R   // Mac

// Limpar cache
// DevTools > Application > Clear Storage > Clear Site Data
```

---

### 8. "Cannot GET /" ao acessar http://localhost:8000

**Causa:** Servidor não iniciou corretamente

**Soluções:**
```powershell
# Verificar se servidor está rodando
netstat -ano | findstr :8000

# Se vazio, iniciar:
python server.py

# Se porta 8000 já está em uso:
python -m http.server 8001  # usar porta 8001
```

Acesse: `http://localhost:8001`

---

### 9. "ModuleNotFoundError: No module named 'socketserver'"

**Causa:** Versão errada de Python ou ambiente incorreto

**Soluções:**
```bash
# Verificar versão Python
python --version  # deve ser 3.6+

# Se for Python 2:
python3 --version  # usar python3
python3 server.py
```

---

### 10. Artigos não aparecem após upload RIS

**Causa:** RIS não contém DOI ou URL válido

**Soluções:**
```javascript
// Abrir Console (F12)
console.log(window.app.articles)  // verificar dados parseados

// Se vazio, o arquivo RIS pode estar:
// - Sem títulos (campo TI)
// - Sem URLs ou DOIs
// - Em formato inválido
```

Usar arquivo `exemplo.ris` para testar parser.

---

### 11. Performance lenta ao carregar muitos artigos

**Causa:** Renderização de centenas de elementos DOM

**Soluções:**
- [ ] Dividir em lotes menores (ex: 50 artigos por vez)
- [ ] Usar navegador mais rápido (Chrome/Firefox)
- [ ] Fechar abas desnecessárias
- [ ] Aumentar RAM disponível

Melhorias planejadas na v2.0:
- Virtualização de lista (carregar sob demanda)
- Paginação automática

---

### 12. "Não foi possível acessar o artigo"

**Causa:** Artigo indisponível ou bloqueado

**Soluções:**
```
├─ Sem URL/DOI?
│  └─ Adicionar manualmente ao RIS
│
├─ SciHub indisponível?
│  └─ Tentar login CAFe
│
├─ Plataforma paga?
│  └─ Fazer login via CAFe
│
└─ Bloqueado por DRM?
   └─ Acessar manualmente no navegador
```

---

## 🔧 Debug Avançado

### Ativar logs no console

```javascript
// No arquivo app.js, adicionar:
window.DEBUG = true;

// Então ver logs com:
console.log('Debug info')
```

### Inspecionar requisições de rede

1. Abrir DevTools (F12)
2. Ir para aba "Network"
3. Fazer ação (upload, download)
4. Ver requisições e respostas

### Verificar localStorage

```javascript
// Console do navegador
console.log(localStorage.getItem('cafe_authenticated'))

// Limpar tudo
localStorage.clear()
location.reload()
```

---

## 📞 Reportar Problemas

Se o problema não está listado:

1. **Coletar informações:**
   - Sistema operacional
   - Navegador e versão
   - Mensagens de erro (do console F12)
   - Passos para reproduzir

2. **Abrir issue no GitHub:**
   ```
   Título: Descrição breve do problema
   
   Descrição:
   - Como reproduzir
   - Comportamento esperado
   - Comportamento atual
   - Screenshots (se aplicável)
   - Logs do console
   ```

3. **Ou enviar email com:**
   - Reprodução do erro
   - Arquivo RIS de teste
   - Dados do console (F12)

---

## ✅ Checklist antes de reportar bug

- [ ] Testei com arquivo `exemplo.ris`?
- [ ] Tentei em navegador diferente?
- [ ] Limpei cache (Ctrl+Shift+R)?
- [ ] Reiniciei o servidor?
- [ ] Verifiquei console (F12)?
- [ ] Vi a mensagem de erro completa?

---

## 🆘 Suporte Rápido

### ChatGPT / IA
Copiar erro e:
```
[Erro do console aqui]

Usando: ArticleDown v1.0
Sistema: [Windows/Mac/Linux]
Navegador: [Chrome/Firefox/Safari/Edge]
Passos:
1. ...
2. ...
```

### Stack Overflow
Tag: `articledown` ou `ris-parser`

### GitHub Issues
Link: https://github.com/seu-usuario/ArticleDown/issues

---

**Última atualização**: Novembro 2024  
**Versão**: 1.0.0 com correções CORS/CSP
