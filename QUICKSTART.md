# 🎯 Guia Rápido - Primeiros Passos

Bem-vindo ao **ArticleDown**! Este guia vai ajudar você a começar em 5 minutos.

## ⚡ Quick Start (5 minutos)

### 1️⃣ Iniciar o Servidor (2 min)

```powershell
# Abrir PowerShell
# Navegar até a pasta do projeto
cd c:\Projetos\ArticleDown

# Iniciar servidor Python
python server.py
```

Você verá:
```
╔════════════════════════════════════════════════════════════╗
║                    ARTICLEDOWN SERVER                      ║
╠════════════════════════════════════════════════════════════╣
║                                                            ║
║  🚀 Servidor iniciado com sucesso!                        ║
║                                                            ║
║  📍 URL: http://localhost:8000                            ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
```

### 2️⃣ Abrir no Navegador (30 segundos)

Clique em: **http://localhost:8000**

Você deve ver uma interface assim:
```
┌─────────────────────────────────────────┐
│            📚 ArticleDown               │
│     Download automático de artigos      │
│                                         │
│  [🔐 Login via CAFe]  [👤 Usuário]     │
│                                         │
│  Passo 1: Enviar arquivo RIS            │
│  ┌─────────────────────────────────┐    │
│  │  📂 Arraste aqui ou clique      │    │
│  │                                 │    │
│  │  Selecione seu arquivo .ris     │    │
│  └─────────────────────────────────┘    │
│                                         │
│  Passo 2: Revisar Artigos               │
│  (Nenhum artigo selecionado)            │
│                                         │
│  Passo 3: Baixar Artigos                │
│  [☑️ Selecionar Todos] [⬇️ Baixar]     │
│                                         │
└─────────────────────────────────────────┘
```

### 3️⃣ Upload do Arquivo RIS (1 min)

**Opção A: Usar arquivo de exemplo**
- Clique na área de upload
- Selecione: `exemplo.ris` (já vem com o projeto)
- Pressione OK

**Opção B: Usar seu próprio arquivo**
- Exporte seu RIS de: Zotero, Mendeley, CrossRef, etc
- Arraste o arquivo para a área de upload

Você verá:
```
✅ Arquivo: exemplo.ris
✅ Artigos encontrados: 7

┌─────────────────────────────────────┐
│ ☐ Machine Learning Applications    │
│   Silva, João et al. (2023)         │
│   Journal of Medical Informatics    │
│   DOI: 10.1016/j.jmi.2023.03.015   │
│                                     │
│ ☐ Deep Learning for NLP            │
│   Chen, Wei et al. (2023)           │
│   Computational Linguistics Review  │
│   DOI: 10.1162/coli_a_00456        │
│                                     │
│ ... (5 artigos mais)                │
└─────────────────────────────────────┘
```

### 4️⃣ Selecionar Artigos (1 min)

```
☐ Machine Learning Applications    ← clique aqui
✓ Deep Learning for NLP             ← selecionado
☐ Blockchain Technology             ← não selecionado
☐ Climate Change Impacts
✓ Quantum Computing
☐ Cybersecurity AI
☐ Protein Folding
```

Opções:
- **☑️ Selecionar Todos**: marca todos de uma vez
- **Marcar individualmente**: clique no checkbox

Botão de download se habilita quando selecionar:
```
✅ [⬇️ Baixar 2 Artigo(s)]  ← habilitado
```

### 5️⃣ Baixar Artigos (1 min)

Clique em **[⬇️ Baixar Selecionados]**

Você verá o progresso:
```
Progresso: 50%

═══════════════════════════════════════

ℹ Iniciando download de 2 artigo(s)...
✓ "Deep Learning for NLP" baixado com sucesso
✗ "Quantum Computing" não acessível
✓ Download finalizado: 1 sucesso(s), 1 erro(s)
```

Os arquivos baixam para a pasta **Downloads** do seu computador!

---

## 📖 Próximos Passos

### 🔐 Usar Login CAFe (Opcional)

Se sua instituição é vinculada ao CAFe:

1. Clique em **[🔐 Login via CAFe]**
2. Digite seu email institucional
   ```
   seu.nome@universidade.br
   ```
3. Após login, você acessa artigos em plataformas pagas!

> **Nota**: Em localhost, é uma simulação. Em produção com HTTPS, conecta de verdade.

### 📚 Usar seus Próprios Artigos

1. Exporte RIS de:
   - **Zotero**: Arquivo → Exportar como RIS
   - **Mendeley**: Right-click → Exportar como RIS
   - **CrossRef**: Selecionar → Ações → Exportar RIS
   - **Google Scholar**: Botão "Cite" → RIS

2. Salve o arquivo `.ris`

3. Arraste para ArticleDown

### 🔧 Resolver Problemas

Se algo não funcionar:

1. **Verifique console** (pressione F12)
   - Procure por mensagens de erro vermelhas
   - Copie o texto completo

2. **Limpe cache**
   - Pressione: `Ctrl + Shift + R`

3. **Reinicie servidor**
   - No PowerShell: `Ctrl + C`
   - Digite novamente: `python server.py`

4. **Consulte**: [TROUBLESHOOTING.md](TROUBLESHOOTING.md)

---

## 📚 Documentação Completa

Para aprofundar, leia:

| Documento | Para quem | Tempo |
|-----------|-----------|-------|
| [README.md](README.md) | Entender o app | 10 min |
| [TECHNICAL.md](TECHNICAL.md) | Desenvolvedores | 20 min |
| [DEPLOYMENT.md](DEPLOYMENT.md) | Deploy em produção | 15 min |
| [TROUBLESHOOTING.md](TROUBLESHOOTING.md) | Resolver problemas | 5-10 min |
| [CHANGELOG.md](CHANGELOG.md) | Ver atualizações | 5 min |

---

## ❓ FAQ Rápido

### P: Como faço para parar o servidor?
**R:** Pressione `Ctrl + C` no PowerShell

### P: Onde os artigos são salvos?
**R:** Pasta Downloads do seu computador

### P: Posso usar em outros computadores?
**R:** Sim! Copie toda a pasta ArticleDown

### P: Funciona em celular/tablet?
**R:** Sim, a interface é responsiva!

### P: Preciso criar uma conta?
**R:** Não! Tudo funciona sem registro

### P: Os downloads são rápidos?
**R:** Depende da plataforma. Artigos abertos em segundos, outros podem levar mais

### P: Posso baixar todos os artigos de uma vez?
**R:** Sim! Use "☑️ Selecionar Todos"

### P: Preciso de internet?
**R:** Sim, para acessar artigos online

### P: É gratuito?
**R:** Sim! ArticleDown é open-source e gratuito

---

## 🎓 Exemplo Prático Completo

```
1. INICIAR
   $ python server.py
   ✓ Servidor rodando em localhost:8000

2. ABRIR NAVEGADOR
   $ http://localhost:8000
   ✓ Interface carregada

3. FAZER LOGIN (opcional)
   > Clique em "🔐 Login via CAFe"
   > Digite: joao.silva@usp.br
   ✓ Autenticado

4. UPLOAD DO RIS
   > Arraste "exemplo.ris" ou "meus_artigos.ris"
   ✓ 7 artigos encontrados

5. SELECIONAR ARTIGOS
   > ☐ Artigo 1
   > ✓ Artigo 2
   > ✓ Artigo 3
   > ☐ Artigo 4
   ✓ 2 selecionados

6. BAIXAR
   > Clique em "⬇️ Baixar 2 Artigo(s)"
   ✓ Artigo 2: BAIXADO
   ✓ Artigo 3: BAIXADO

7. RESULTADO
   > Pasta Downloads
   > - artigo_2_2023.pdf
   > - artigo_3_2023.pdf
   ✓ Pronto!
```

---

## 🆘 Precisa de Ajuda?

### Erro Comum: "Page not found"
```
✓ Confirme: http://localhost:8000 (com :8000)
✓ Servidor está rodando? (veja PowerShell)
✓ Não use: http://localhost (sem :8000)
```

### Erro: "CORS Error"
```
✓ Já foi corrigido na v1.0.1
✓ Reinicie o servidor (Ctrl+C, depois python server.py)
✓ Limpe cache (Ctrl+Shift+R)
```

### Arquivo RIS não aparece
```
✓ Verifique extensão: arquivo.ris (não .txt)
✓ Abra console (F12) e procure por erros
✓ Tente com exemplo.ris primeiro
```

---

## 🚀 Próximas Features (Roadmap)

Planejado para futuras versões:
- [ ] Sincronizar com Zotero/Mendeley
- [ ] Extrair metadados de PDFs já baixados
- [ ] Histórico de downloads
- [ ] Integração com Google Drive
- [ ] OCR para artigos em imagem
- [ ] Análise de sentimento em resumos

---

## 💡 Dicas & Truques

### 💻 Dica 1: Abrir DevTools
```
Windows/Linux: F12
Mac: Cmd + Option + I

Útil para ver erros e debugar
```

### 💻 Dica 2: Tester em outro Computador
```
Se seu IP for 192.168.1.100:
http://192.168.1.100:8000

(Todos na mesma rede)
```

### 💻 Dica 3: Usar Arquivo de Exemplo
```
exemplo.ris já vem no projeto
Perfeito para testar sem seus dados
```

### 💻 Dica 4: Sem Internet? Tenta Offline
```
Uma vez baixado, PDF abre sem internet
ArticleDown precisa de internet só para download
```

---

## ✅ Checklist Primeiro Uso

- [ ] Python 3.6+ instalado?
- [ ] Abriu `http://localhost:8000`?
- [ ] Fez upload de `exemplo.ris`?
- [ ] Selecionou 1-2 artigos?
- [ ] Clicou em "Baixar"?
- [ ] Arquivo apareceu em Downloads?
- [ ] Consegue abrir o PDF?
- [ ] Quer entender mais? → Leia [README.md](README.md)

---

## 🎉 Parabéns!

Você conseguiu fazer seu primeiro download com ArticleDown! 🎊

Próximos passos:
1. **Explorar** outras funcionalidades
2. **Ler** documentação completa
3. **Usar** seus próprios artigos
4. **Dar feedback** sobre o app
5. **Compartilhar** com colegas

---

**Precisa de ajuda?** Leia [TROUBLESHOOTING.md](TROUBLESHOOTING.md)

**Quer deploy em produção?** Leia [DEPLOYMENT.md](DEPLOYMENT.md)

**Desenvolvimento?** Leia [TECHNICAL.md](TECHNICAL.md)

---

**Versão**: 1.0.1  
**Data**: Novembro 2024  
**Status**: ✅ Pronto para uso
