# 🤝 Contribuindo ao ArticleDown

Obrigado por considerar contribuir ao ArticleDown! Este documento explica como você pode ajudar.

## 🎯 Como Contribuir

### Reportar Bugs 🐛

Encontrou um problema? Abra uma issue no GitHub com:

```markdown
**Descrição**
[Descrição clara do bug]

**Como reproduzir**
1. Passo 1
2. Passo 2
3. ...

**Comportamento esperado**
[O que deveria acontecer]

**Comportamento atual**
[O que realmente acontece]

**Ambiente**
- SO: Windows/Mac/Linux
- Navegador: Chrome/Firefox/Safari/Edge v...
- ArticleDown: v1.0.1

**Capturas de tela**
[Se aplicável]

**Logs do console**
[Se aplicável - pressione F12]
```

### Sugerir Melhorias 💡

Ideias para novos recursos?

```markdown
**Problema/Caso de uso**
[Qual problema isso resolve?]

**Solução proposta**
[Como deveria funcionar?]

**Alternativas consideradas**
[Outras abordagens?]

**Contexto adicional**
[Informações úteis]
```

### Contribuir com Código 📝

#### 1. Fork o Repositório
```bash
# Clonar seu fork
git clone https://github.com/seu-usuario/ArticleDown.git
cd ArticleDown
```

#### 2. Criar Branch para Feature
```bash
# Criar e checkout branch
git checkout -b feature/sua-feature-aqui

# Exemplos de nomes bons:
# feature/adicionar-suporte-bibtex
# bugfix/corrigir-cors-error
# docs/melhorar-readme
# refactor/otimizar-parser
```

#### 3. Fazer Mudanças
```bash
# Editar arquivos conforme necessário
# Testar localmente (python server.py)
# Verificar no navegador (F12 console)
```

#### 4. Commit com Mensagens Claras
```bash
# Bons exemplos:
git commit -m "Adicionar suporte a formato BibTeX"
git commit -m "Corrigir erro de CORS em Firefox"
git commit -m "Documentar fluxo de autenticação CAFe"

# Evitar:
git commit -m "fix bug"
git commit -m "changes"
```

#### 5. Push e Pull Request
```bash
# Push para seu fork
git push origin feature/sua-feature-aqui

# Abrir PR no GitHub
# Descrever mudanças claramente
# Referenciar issues relacionadas (#123)
```

---

## 📋 Diretrizes de Código

### Padrões de Estilo

#### JavaScript
```javascript
// ✅ Bom
function parseRISFile(content) {
  const articles = [];
  
  const entries = content.split('\n\n');
  entries.forEach(entry => {
    const article = parseEntry(entry);
    if (isValid(article)) {
      articles.push(article);
    }
  });
  
  return articles;
}

// ❌ Ruim
function parse(c){
var a=[];var e=c.split('\n\n');for(var i=0;i<e.length;i++){var ar=parseEntry(e[i]);if(isValid(ar)){a.push(ar)}}return a;}
```

#### HTML
```html
<!-- ✅ Bom -->
<button 
  id="downloadBtn" 
  class="btn btn-primary" 
  disabled>
  ⬇️ Baixar Selecionados
</button>

<!-- ❌ Ruim -->
<button id="downloadBtn" class="btn btn-primary" disabled>Download</button>
```

#### CSS
```css
/* ✅ Bom */
.upload-area {
    border: 2px dashed var(--border-color);
    border-radius: 8px;
    padding: 40px;
    transition: all 0.3s ease;
}

.upload-area:hover {
    border-color: var(--primary-color);
    background-color: #e0e7ff;
}

/* ❌ Ruim */
.upload-area { border: 2px dashed #e2e8f0; border-radius: 8px; padding: 40px; }
.upload-area:hover { border: 2px solid #2563eb; background: #e0e7ff; }
```

### Comentários

```javascript
/**
 * Analisa arquivo RIS
 * @param {string} content - Conteúdo do arquivo
 * @returns {Array} Array de artigos parseados
 * @throws {Error} Se formato inválido
 * 
 * @example
 * const articles = RISParser.parse(fileContent);
 */
function parse(content) {
  // Implementação
}
```

### Nomes Significativos

```javascript
// ✅ Bom
const authorsList = article.authors;
const isValidArticle = RISParser.isValid(article);
const downloadProgress = 45; // 0-100

// ❌ Ruim
const al = article.authors;
const valid = RISParser.isValid(article);
const prog = 45;
```

---

## 🧪 Testando suas Mudanças

### Testes Manuais

```
1. Iniciar servidor
   python server.py

2. Abrir navegador
   http://localhost:8000

3. Testar funcionalidade
   - Upload RIS
   - Parsing correto
   - Seleção de artigos
   - Download

4. Verificar console (F12)
   - Sem erros JavaScript
   - Sem warnings
   - Mensagens adequadas

5. Teste em múltiplos navegadores
   - Chrome
   - Firefox
   - Safari
   - Edge
```

### Checklist de Teste

- [ ] Funciona em localhost?
- [ ] Console sem erros (F12)?
- [ ] Funciona em múltiplos navegadores?
- [ ] Responsivo em mobile?
- [ ] Performance aceitável?
- [ ] Documentação atualizada?

---

## 📝 Atualizando Documentação

Se sua mudança afeta:

### 1. Interface/Funcionalidades
→ Atualizar [README.md](README.md)

### 2. Processo de Deploy
→ Atualizar [DEPLOYMENT.md](DEPLOYMENT.md)

### 3. Arquitetura/Código
→ Atualizar [TECHNICAL.md](TECHNICAL.md)

### 4. Troubleshooting
→ Atualizar [TROUBLESHOOTING.md](TROUBLESHOOTING.md)

### 5. Novidade/Mudança
→ Adicionar em [CHANGELOG.md](CHANGELOG.md)

### Template para CHANGELOG

```markdown
### [Versão X.X.X] - YYYY-MM-DD

#### Added
- Nova funcionalidade 1
- Nova funcionalidade 2

#### Changed
- Mudança 1
- Mudança 2

#### Fixed
- Bug fix 1
- Bug fix 2

#### Deprecated
- Função X será removida em v2.0

#### Removed
- Função Y removida

#### Security
- Correção de segurança
```

---

## 🎁 Tipos de Contribuição Bem-Vindas

### 📚 Documentação
- Melhorar README/guias
- Traduzir documentação
- Adicionar mais exemplos
- Corrigir typos

### 🐛 Bug Fixes
- Corrigir erros reportados
- Melhorar tratamento de erro
- Otimizar performance

### ✨ Novas Funcionalidades
- Suporte a novos formatos (BibTeX, etc)
- Novos métodos de download
- Integração com outras plataformas
- Melhorias na UI/UX

### 🔧 Refatoração
- Melhorar estrutura do código
- Separar responsabilidades
- Remover código duplicado

### ♿ Acessibilidade
- Melhorar ARIA labels
- Contrast melhor
- Teclado navigation

### 🌐 Internacionalização
- Adicionar novos idiomas
- Melhorar traduções existentes

---

## 📊 Processo de Review

### Seu Pull Request será avaliado em:

1. **Funcionalidade** ✅
   - Soluciona o problema?
   - Funciona como proposto?

2. **Qualidade de Código** 📝
   - Segue padrões?
   - Bem comentado?
   - Sem duplicação?

3. **Testes** 🧪
   - Testado manualmente?
   - Funciona em múltiplos navegadores?

4. **Documentação** 📚
   - README atualizado?
   - Código comentado?
   - CHANGELOG atualizado?

5. **Performance** ⚡
   - Não degrada performance?
   - Assets otimizados?

### Possíveis Respostas:

- ✅ **Aprovado** - Merge automático
- 📝 **Mudanças solicitadas** - Faça ajustes
- ❓ **Dúvidas** - Responda aos comentários

---

## 💡 Ideias para Contribuições

### Fáceis (Bom para Iniciantes)
- [ ] Melhorar documentação
- [ ] Corrigir typos
- [ ] Adicionar comentários ao código
- [ ] Criar testes simples
- [ ] Melhorar UI labels

### Intermediárias
- [ ] Adicionar suporte a novo formato (BibTeX)
- [ ] Otimizar parser RIS
- [ ] Melhorar tratamento de erros
- [ ] Adicionar temas customizáveis
- [ ] Implementar Service Worker (offline)

### Avançadas
- [ ] Integração real com CAFe SAML2
- [ ] Sincronização com Zotero/Mendeley API
- [ ] Backend para armazenar histórico
- [ ] Dashboard de analytics
- [ ] Sistema de plugins

### Muito Avançadas
- [ ] Análise NLP dos resumos
- [ ] Machine learning para recomendações
- [ ] Extração automática de metadados
- [ ] OCR para PDFs
- [ ] Interface REST API

---

## 🚀 Roadmap - Como Ajudar

### v2.0 (Próxima)
- [ ] Suporte BibTeX (Help needed!)
- [ ] Integração Zotero (Help needed!)
- [ ] Histórico de downloads (Help needed!)
- [ ] Paginação de artigos (Help needed!)

### v3.0 (Futuro)
- [ ] Backend Node.js (Help needed!)
- [ ] Banco de dados (Help needed!)
- [ ] API REST (Help needed!)
- [ ] Dashboard web (Help needed!)

**Interessado em ajudar com algum item?** Abra uma issue ou entre em contato!

---

## 🎓 Recursos para Desenvolvedores

### Documentação Técnica
- [TECHNICAL.md](TECHNICAL.md) - Arquitetura
- [DEPLOYMENT.md](DEPLOYMENT.md) - Deploy
- Código comentado nos arquivos .js

### Ferramentas Recomendadas
- VS Code (editor)
- Firefox Developer Edition
- Chrome DevTools
- Postman (para testar APIs)

### Aprender Mais
- [MDN Web Docs](https://developer.mozilla.org)
- [JavaScript.info](https://javascript.info)
- [RIS Format](https://en.wikipedia.org/wiki/RIS_(file_format))
- [SAML 2.0](https://en.wikipedia.org/wiki/SAML_2.0)

---

## 📞 Comunicação

### Canais
- 🐙 GitHub Issues (bug reports, features)
- 💬 GitHub Discussions (perguntas, ideias)
- 📧 Email (para privado)

### Esperado Responder Em
- Bugs críticos: 24 horas
- Bugs normais: 3-7 dias
- Sugestões: 1-2 semanas

### Código de Conduta

Somos comprometidos com um ambiente inclusivo:
- ✅ Seja respeitoso
- ✅ Aceite críticas construtivas
- ✅ Foque no trabalho, não na pessoa
- ❌ Sem xingamentos, preconceitos, assédio

---

## 🏆 Reconhecimento

### Contribuidores são Reconhecidos por:
1. Menção em README.md
2. Crédito em releases
3. Badge de contributor
4. Reconhecimento na comunidade

---

## ❓ Dúvidas?

Não sabe por onde começar?

1. Leia [TECHNICAL.md](TECHNICAL.md)
2. Explore o código
3. Abra uma discussão no GitHub
4. Entre em contato

---

## 📜 Licença

Ao contribuir, você concorda que suas contribuições serão licenciadas sob a mesma licença do projeto (MIT).

---

**Obrigado por contribuir! 🎉**

Suas contribuições tornam ArticleDown melhor para todos! 

---

**Última atualização**: Novembro 2024  
**Versão**: 1.0.1
