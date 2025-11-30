# 🚀 Guia de Deployment - ArticleDown

## Opções de Execução

### 1️⃣ Desenvolvimento Local (Recomendado)

#### Python 3.6+
```bash
# Navegar até o diretório
cd c:\Projetos\ArticleDown

# Executar servidor
python server.py
```

Acesse: **http://localhost:8000**

#### Node.js / npm
```bash
cd c:\Projetos\ArticleDown

# Instalar http-server globalmente (primeira vez)
npm install -g http-server

# Iniciar servidor
http-server -p 8000 -o
```

#### PowerShell Nativo (Windows)
```powershell
cd c:\Projetos\ArticleDown

# Iniciar servidor Python
python -m http.server 8000
```

---

### 2️⃣ Servidor Apache

#### Pré-requisitos
- Apache 2.4+ instalado
- mod_rewrite ativado
- mod_headers ativado

#### Instalação

1. **Copiar arquivos para DocumentRoot:**
```bash
# Windows
xcopy /E "c:\Projetos\ArticleDown\*" "C:\Apache24\htdocs\articledown\"

# Linux
sudo cp -r /caminho/para/ArticleDown/* /var/www/html/articledown/
```

2. **Ativar módulos necessários:**
```bash
# Windows (cmd como Admin)
httpd -k restart

# Linux (Ubuntu/Debian)
sudo a2enmod rewrite
sudo a2enmod headers
sudo systemctl restart apache2
```

3. **Copiar .htaccess:**
O arquivo `.htaccess` já está no projeto. Certifique-se de que está no diretório raiz.

4. **Configurar VirtualHost (opcional):**
```apache
<VirtualHost *:80>
    ServerName articledown.local
    DocumentRoot "C:/Apache24/htdocs/articledown"
    
    <Directory "C:/Apache24/htdocs/articledown">
        Options Indexes FollowSymLinks
        AllowOverride All
        Require all granted
    </Directory>
</VirtualHost>
```

5. **Adicionar ao hosts (para localhost):**
```
127.0.0.1   articledown.local
```

6. **Acessar:**
```
http://articledown.local
```

---

### 3️⃣ Servidor Nginx

#### Pré-requisitos
- Nginx 1.18+ instalado

#### Instalação

1. **Windows (WSL2 recomendado)**
```bash
# Instalar Nginx em WSL2
wsl sudo apt-get update
wsl sudo apt-get install nginx

# Copiar configuração
wsl sudo cp nginx.conf /etc/nginx/sites-available/articledown

# Ativar site
wsl sudo ln -s /etc/nginx/sites-available/articledown /etc/nginx/sites-enabled/

# Reiniciar Nginx
wsl sudo systemctl restart nginx
```

2. **Linux (Ubuntu/Debian)**
```bash
# Instalar Nginx
sudo apt-get update
sudo apt-get install nginx

# Copiar projeto
sudo cp -r /caminho/para/ArticleDown /var/www/articledown

# Copiar configuração
sudo cp nginx.conf /etc/nginx/sites-available/articledown

# Ativar site
sudo ln -s /etc/nginx/sites-available/articledown /etc/nginx/sites-enabled/

# Desativar site padrão (opcional)
sudo unlink /etc/nginx/sites-enabled/default

# Reiniciar Nginx
sudo systemctl restart nginx
```

3. **Acessar:**
```
http://localhost
```

---

### 4️⃣ Docker

#### Dockerfile
```dockerfile
FROM nginx:alpine

# Copiar arquivos da aplicação
COPY . /usr/share/nginx/html/

# Copiar configuração Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

#### Build e Run
```bash
# Build da imagem
docker build -t articledown:latest .

# Executar container
docker run -d -p 8000:80 --name articledown articledown:latest

# Parar container
docker stop articledown
```

Acesse: **http://localhost:8000**

---

### 5️⃣ Docker Compose

#### docker-compose.yml
```yaml
version: '3.8'

services:
  articledown:
    build: .
    ports:
      - "8000:80"
    volumes:
      - ./:/usr/share/nginx/html/
    environment:
      - NODE_ENV=production
    restart: unless-stopped
```

#### Executar
```bash
# Iniciar
docker-compose up -d

# Parar
docker-compose down
```

---

### 6️⃣ GitHub Pages (Hospedagem Gratuita)

#### Passos

1. **Criar repositório no GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/seu-usuario/ArticleDown.git
git push -u origin main
```

2. **Ativar GitHub Pages**
   - Ir para Settings → Pages
   - Selecionar branch: `main`
   - Selecionar pasta: `/root`
   - Salvar

3. **Acessar**
```
https://seu-usuario.github.io/ArticleDown/
```

⚠️ **Nota:** CAFe SAML2 requer HTTPS, então GitHub Pages funcionará bem para produção.

---

### 7️⃣ Vercel (Recomendado para Produção)

#### Passos

1. **Criar conta em vercel.com**

2. **Conectar repositório GitHub**

3. **Configurar:**
   - Framework: Other (Static)
   - Root Directory: . (root)
   - Build Command: (deixar em branco)
   - Output Directory: . (root)

4. **Deploy automático**
   - Cada push para `main` deploy automaticamente

---

## 🔒 Produção com HTTPS e CAFe

### Obter Certificado SSL

#### Let's Encrypt (Gratuito)
```bash
# Com Certbot
sudo apt-get install certbot python3-certbot-nginx

# Obter certificado
sudo certbot certonly --nginx -d seudominio.com.br

# Renovação automática
sudo systemctl enable certbot.timer
```

#### Configurar Nginx com SSL
```nginx
server {
    listen 443 ssl http2;
    server_name seudominio.com.br;
    
    ssl_certificate /etc/letsencrypt/live/seudominio.com.br/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/seudominio.com.br/privkey.pem;
    
    # ... resto da configuração ...
}

# Redirecionar HTTP para HTTPS
server {
    listen 80;
    server_name seudominio.com.br;
    return 301 https://$server_name$request_uri;
}
```

### Integração CAFe Real

Editar `cafe-auth.js`:
```javascript
// Descomente para produção HTTPS real:
if (window.location.protocol === 'https:' && !window.location.hostname.includes('localhost')) {
    // Usar redirectToCAFe() ao invés de simulateCAFeLogin()
    this.redirectToCAFe();
}
```

---

## 📊 Monitoramento

### Logs do Servidor

#### Python
```bash
# Ver requisições em tempo real
python server.py
```

#### Nginx
```bash
# Acessar logs
sudo tail -f /var/log/nginx/articledown.access.log
sudo tail -f /var/log/nginx/articledown.error.log
```

#### Apache
```bash
# Acessar logs
tail -f C:\Apache24\logs\access.log
tail -f C:\Apache24\logs\error.log
```

---

## 🔍 Troubleshooting

### "CORS Error" ou "ERR_BLOCKED_BY_CLIENT"
✅ Já corrigido no `server.py` com headers CORS apropriados.

### "Não consigo fazer login via CAFe"
- Certifique-se de estar usando HTTPS em produção
- Use a autenticação simulada em desenvolvimento
- Verifique se o IdP da RNP está acessível

### "Aplicação lenta"
- Ativar compressão Gzip (já configurado)
- Usar CDN para arquivos estáticos
- Implementar cache agressivo

---

## 📈 Performance

### Otimizações Recomendadas

1. **CDN (Cloudflare, CloudFront, etc)**
```bash
# Apontar DNS para CDN
# Implementar cache de 30 dias para arquivos estáticos
```

2. **Minificação**
```bash
# Instalar minificadores
npm install -g terser clean-css-cli

# Minificar arquivos
terser app.js -o app.min.js
cleancss styles.css -o styles.min.css
```

3. **Service Workers (Offline)**
Adicionar arquivo `sw.js` para cache offline.

---

## 📋 Checklist de Deployment

### Pré-deployment
- [ ] Testar em localhost
- [ ] Verificar CORS headers
- [ ] Testar upload RIS
- [ ] Testar seleção de artigos
- [ ] Validar responsividade

### Deployment
- [ ] Escolher plataforma (Apache/Nginx/Docker/Vercel)
- [ ] Configurar domínio
- [ ] Obter certificado SSL
- [ ] Fazer backup dos arquivos
- [ ] Testar em produção

### Pós-deployment
- [ ] Monitorar logs
- [ ] Testar CAFe (se HTTPS)
- [ ] Coletar feedback dos usuários
- [ ] Planejar manutenção

---

## 📞 Suporte

Para problemas de deployment:
1. Verificar logs do servidor
2. Validar configuração de headers
3. Testar conectividade
4. Abrir issue no GitHub

---

**Última atualização**: Novembro 2024
**Versão**: 1.0.0
