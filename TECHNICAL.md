# 📖 Documentação Técnica - ArticleDown

## Arquitetura da Aplicação

O ArticleDown é uma aplicação web single-page que funciona totalmente no navegador do usuário, sem necessidade de backend.

### Componentes Principais

```
┌─────────────────────────────────────────────────────────────┐
│                        UI/HTML                              │
│              (index.html + styles.css)                      │
└────────┬──────────────────────────┬──────────────────────────┘
         │                          │
    ┌────▼─────────┐         ┌──────▼──────────┐
    │   App.js     │         │ ris-parser.js   │
    │ (Controlador)│         │   (Parser RIS)  │
    └────┬─────────┘         └────────────────┘
         │
    ┌────┴──────────────────────────────────────┐
    │                                            │
    │     ┌─────────────────────────────────┐   │
    │     │  article-downloader.js          │   │
    │     │  (Sistema de Download)          │   │
    │     └─────────────────────────────────┘   │
    │                                            │
    │     ┌─────────────────────────────────┐   │
    │     │  cafe-auth.js                   │   │
    │     │  (Autenticação CAFe)            │   │
    │     └─────────────────────────────────┘   │
    │                                            │
    └────────────────────────────────────────────┘
```

## Fluxo de Dados

### 1. Upload de Arquivo RIS

```
Usuário seleciona arquivo RIS
        ↓
App.handleFileUpload()
        ↓
RISParser.parse() - Analisa conteúdo
        ↓
RISParser.formatForDisplay() - Formata para exibição
        ↓
App.displayArticles() - Renderiza lista na UI
```

### 2. Autenticação CAFe

```
Usuário clica "Login via CAFe"
        ↓
App.loginCAFe()
        ↓
CAFeAuth.login()
        ├─ Dev: Simula login com email
        └─ Prod: Redireciona para SAML2
        ↓
Dados armazenados em localStorage
        ↓
App.updateAuthUI() - Atualiza interface
```

### 3. Download de Artigos

```
Usuário seleciona artigos e clica "Baixar"
        ↓
App.startDownload()
        ↓
ArticleDownloader.queueDownloads()
        ↓
Para cada artigo:
    ├─ Se SciHub disponível → downloadFromSciHub()
    ├─ Se CAFe autenticado → downloadViaCAFe()
    └─ Senão → downloadDirect()
        ↓
ArticleDownloader.saveFile()
        ↓
Arquivo baixado para pasta Downloads
```

## Estrutura do RIS Parser

### Campos Suportados

```javascript
{
  id: string,              // ID único gerado
  type: string,            // Tipo (JOUR, CONF, etc)
  title: string,           // Título do artigo
  authors: string[],       // Lista de autores
  year: string,            // Ano de publicação
  journal: string,         // Nome do periódico
  volume: string,          // Volume
  issue: string,           // Número/Issue
  pages: string,           // Intervalo de páginas
  doi: string,             // DOI
  url: string,             // URL
  abstract: string,        // Resumo
  keywords: string[],      // Palavras-chave
  rawFields: {}            // Campos não mapeados
}
```

### Mapeamento de Tags RIS

| Tag RIS | Campo | Descrição |
|---------|-------|-----------|
| TY | type | Tipo de publicação |
| TI | title | Título |
| AU | authors[] | Autor (pode ser múltiplo) |
| PY | year | Ano |
| JO | journal | Periódico/Journal |
| VL | volume | Volume |
| IS | issue | Número da edição |
| SP | pages | Página início |
| EP | pages | Página fim |
| DO | doi | Digital Object Identifier |
| UR | url | URL |
| AB | abstract | Resumo/Abstract |
| KW | keywords[] | Palavra-chave (pode ser múltipla) |

## Sistema de Autenticação CAFe

### Fluxo SAML2 (Produção)

```
1. App redireciona para IdP CAFe
2. Usuário faz login em sua instituição
3. IdP retorna SAML Response assinado
4. App valida resposta e extrai atributos do usuário
5. Token de acesso é gerado
6. Sessão é mantida em localStorage
```

### Dados Armazenados

```javascript
localStorage['cafe_authenticated'] = {
  isAuthenticated: true,
  userInfo: {
    email: string,
    name: string,
    institution: string,
    loginTime: ISO8601 string
  },
  accessToken: string,
  timestamp: number  // Para controle de expiração (24h)
}
```

### Provedores Suportados via CAFe

- ScienceDirect (Elsevier)
- SpringerLink
- Wiley Online Library
- Taylor & Francis
- SAGE Journals
- JSTOR
- Cambridge University Press
- Oxford Academic

## Sistema de Download

### Estratégia de Múltiplas Tentativas

```javascript
try {
  if (article.doi && canUseSciHub()) {
    // 1ª tentativa: SciHub (melhor para artigos científicos)
    downloadFromSciHub(article)
  } else if (isAuthenticated && isPaidPlatform(url)) {
    // 2ª tentativa: CAFe (acesso institucional)
    downloadViaCAFe(article)
  } else {
    // 3ª tentativa: Acesso direto (artigos abertos)
    downloadDirect(article)
  }
} catch (error) {
  // Log do erro para o usuário
}
```

### Geração de Nomes de Arquivo

```javascript
filename = title
  .toLowerCase()
  .replace(/[^\w\s-]/g, '')  // Remove caracteres especiais
  .replace(/\s+/g, '_')       // Espaços para underscore
  .substring(0, 50)           // Limita tamanho

// Exemplo: "Machine Learning in Healthcare 2023"
// Resultado: "machine_learning_in_healthc_2023.pdf"
```

## Eventos Customizados

A aplicação usa eventos personalizados para comunicação entre módulos:

```javascript
// Progresso de download
window.addEventListener('downloadProgress', (e) => {
  e.detail.progress // 0-100
})

// Log de download
window.addEventListener('downloadLog', (e) => {
  e.detail.level    // 'info', 'success', 'error', 'warning'
  e.detail.message  // mensagem de log
})

// Login CAFe bem-sucedido
window.addEventListener('cafeLoginSuccess', (e) => {
  e.detail.userInfo // informações do usuário
})
```

## Tratamento de Erros

### Hierarquia de Tratamento

```
Try-Catch Global
    ↓
Validação de Entrada
    ↓
Tentativas de Acesso (3 níveis)
    ↓
Fallback para usuário
    ↓
Logging em console + UI
```

### Mensagens de Erro Comuns

| Erro | Causa | Solução |
|------|-------|---------|
| "Arquivo RIS inválido" | Formato incorreto | Verifique o arquivo RIS |
| "Artigo sem URL/DOI" | Dados incompletos | Editie o RIS manualmente |
| "Acesso negado" | Sem autenticação CAFe | Faça login antes de download |
| "Provedor não acessível" | Conexão falhou | Verifique internet e CAFe |

## Performance

### Otimizações Implementadas

1. **Parsing Eficiente**: Parser RIS otimizado com regex
2. **Lazy Loading**: Artigos renderizados sob demanda
3. **Event Delegation**: Listener único para múltiplos elementos
4. **LocalStorage**: Sessão persistida sem servidor
5. **Blob URLs**: Arquivos processados em memória

### Limitações

- Tamanho máximo de RIS: ~100 MB (limitado pela memória do navegador)
- Artigos simultâneos: 5 (para evitar throttling de servidores)
- Timeout de download: 30 segundos por arquivo

## Browser Compatibility

| Browser | Versão | Status |
|---------|--------|--------|
| Chrome | 60+ | ✅ Completo |
| Firefox | 55+ | ✅ Completo |
| Safari | 11+ | ✅ Completo |
| Edge | 79+ | ✅ Completo |
| IE 11 | - | ❌ Não suportado |

## Desenvolvimento Local

### Pré-requisitos

- Python 3.6+ OU Node.js 12+
- Um navegador web moderno

### Iniciar Servidor

```bash
# Opção 1: Python
python server.py

# Opção 2: Node.js
npx http-server -p 8000

# Opção 3: Python http.server
python -m http.server 8000
```

### Acessar Aplicação

```
http://localhost:8000
```

## Debugging

### Console do Navegador

Abra DevTools (F12) e verifique:

```javascript
// Verificar autenticação
console.log(cafeAuth.getUserInfo())

// Verificar artigos carregados
console.log(window.app.articles)

// Verificar artigos selecionados
console.log(window.app.selectedArticles)
```

### Limpar Dados Locais

```javascript
// No console do navegador
localStorage.clear()
location.reload()
```

## Segurança

### Considerações Implementadas

1. **CORS**: Usa serviços proxy para contornar restrições
2. **XSS**: Conteúdo HTML escapado corretamente
3. **LocalStorage**: Dados sensíveis codificados (em produção)
4. **HTTPS**: Recomendado em produção para CAFe
5. **Token Expiration**: Tokens expiram em 24 horas

### Antes de Produção

```javascript
// Adicionar ao cafe-auth.js
const encryptToken = (token) => {
  // Implementar criptografia real
}

const decryptToken = (encrypted) => {
  // Implementar descriptografia real
}
```

## Roadmap Futuro

### v2.0
- [ ] Armazenamento em nuvem (Google Drive, OneDrive)
- [ ] Sincronização com gerenciadores de referências (Zotero, Mendeley)
- [ ] Extração de metadados de PDFs baixados
- [ ] OCR para artigos em formato imagem

### v3.0
- [ ] Backend para processamento em batch
- [ ] Banco de dados para histórico de downloads
- [ ] API RESTful para integração com outras ferramentas
- [ ] Suporte a múltiplos idiomas

### v4.0
- [ ] Análise de texto com NLP
- [ ] Geração de resumos automáticos
- [ ] Clustering de artigos relacionados
- [ ] Recomendações personalizadas

## Referências

- [RIS Format Specification](https://en.wikipedia.org/wiki/RIS_%28file_format%29)
- [CAFe (Comunidade Acadêmica Federada)](https://www.rnp.br/servicos/cafe)
- [SAML 2.0](https://en.wikipedia.org/wiki/SAML_2.0)
- [CORS](https://developer.mozilla.org/pt-BR/docs/Web/HTTP/CORS)
- [Fetch API](https://developer.mozilla.org/pt-BR/docs/Web/API/Fetch_API)

---

**Última atualização**: Novembro 2024  
**Versão**: 1.0.0
