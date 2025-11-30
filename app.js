// Lógica principal da aplicação
class App {
    constructor() {
        this.articles = [];
        this.selectedArticles = [];
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateAuthUI();
    }

    setupEventListeners() {
        // Upload de arquivo RIS
        const uploadArea = document.getElementById('uploadArea');
        const fileInput = document.getElementById('fileInput');

        uploadArea.addEventListener('click', () => fileInput.click());

        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('drag-over');
        });

        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('drag-over');
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('drag-over');
            this.handleFileUpload(e.dataTransfer.files[0]);
        });

        fileInput.addEventListener('change', (e) => {
            if (e.target.files[0]) {
                this.handleFileUpload(e.target.files[0]);
            }
        });

        // Autenticação
        document.getElementById('loginCafeBtn').addEventListener('click', () => {
            this.loginCAFe();
        });

        document.getElementById('logoutBtn').addEventListener('click', () => {
            this.logoutCAFe();
        });

        // Seleção de artigos
        document.getElementById('selectAllBtn').addEventListener('click', () => {
            this.toggleSelectAll();
        });

        // Download
        document.getElementById('downloadBtn').addEventListener('click', () => {
            this.startDownload();
        });

        // Eventos de progresso
        window.addEventListener('downloadProgress', (e) => {
            this.updateProgressBar(e.detail.progress);
        });

        window.addEventListener('downloadLog', (e) => {
            this.addLogEntry(e.detail.level, e.detail.message);
        });

        window.addEventListener('cafeLoginSuccess', () => {
            this.updateAuthUI();
        });
    }

    /**
     * Manipula upload de arquivo RIS
     */
    async handleFileUpload(file) {
        if (!file) return;

        try {
            const content = await file.text();
            this.articles = RISParser.parse(content);

            // Formatar artigos para exibição
            this.articles = this.articles.map(a => RISParser.formatForDisplay(a));

            // Filtrar artigos válidos
            this.articles = this.articles.filter(a => RISParser.isValid(a));

            this.displayArticles();
            this.updateFileInfo(file.name, this.articles.length);
        } catch (error) {
            alert(`Erro ao processar arquivo: ${error.message}`);
            console.error(error);
        }
    }

    /**
     * Exibe informações do arquivo
     */
    updateFileInfo(filename, count) {
        document.getElementById('fileName').textContent = filename;
        document.getElementById('articleCount').textContent = count;
        document.getElementById('fileInfo').classList.remove('hidden');
        
        if (count > 0) {
            document.getElementById('selectAllBtn').disabled = false;
        }
    }

    /**
     * Exibe lista de artigos
     */
    displayArticles() {
        const list = document.getElementById('articlesList');
        const noArticles = document.getElementById('noArticles');

        list.innerHTML = '';
        this.selectedArticles = [];

        if (this.articles.length === 0) {
            noArticles.style.display = 'block';
            return;
        }

        noArticles.style.display = 'none';

        this.articles.forEach((article, index) => {
            const articleElement = this.createArticleElement(article, index);
            list.appendChild(articleElement);
        });
    }

    /**
     * Cria elemento de artigo para exibição
     */
    createArticleElement(article, index) {
        const div = document.createElement('div');
        div.className = 'article-item';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.dataset.index = index;
        checkbox.addEventListener('change', (e) => {
            this.toggleArticleSelection(index, e.target.checked);
        });

        const content = document.createElement('div');
        content.className = 'article-content';

        const titleDiv = document.createElement('div');
        titleDiv.className = 'article-title';
        titleDiv.textContent = article.title || 'Título não disponível';

        const authorsDiv = document.createElement('div');
        authorsDiv.className = 'article-authors';
        authorsDiv.textContent = article.authorsDisplay;

        const detailsDiv = document.createElement('div');
        detailsDiv.style.fontSize = '0.9rem';
        detailsDiv.style.color = '#64748b';

        const parts = [];
        if (article.journal) parts.push(article.journal);
        if (article.year) parts.push(`(${article.year})`);
        if (article.volume) parts.push(`v.${article.volume}`);
        if (article.issue) parts.push(`n.${article.issue}`);

        detailsDiv.textContent = parts.join(' - ');

        content.appendChild(titleDiv);
        content.appendChild(authorsDiv);
        if (parts.length > 0) content.appendChild(detailsDiv);

        // Link do artigo
        if (article.url || article.doi) {
            const urlDiv = document.createElement('div');
            urlDiv.className = 'article-url';

            const link = document.createElement('a');
            link.href = article.doi 
                ? `https://doi.org/${article.doi}` 
                : article.url;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';

            if (article.doi) {
                link.textContent = `DOI: ${article.doi}`;
            } else {
                link.textContent = article.url;
            }

            urlDiv.appendChild(link);
            content.appendChild(urlDiv);
        }

        div.appendChild(checkbox);
        div.appendChild(content);

        return div;
    }

    /**
     * Controla seleção de artigos
     */
    toggleArticleSelection(index, checked) {
        if (checked) {
            if (!this.selectedArticles.includes(index)) {
                this.selectedArticles.push(index);
            }
        } else {
            this.selectedArticles = this.selectedArticles.filter(i => i !== index);
        }

        this.updateDownloadButton();
    }

    /**
     * Seleciona/desseleciona todos os artigos
     */
    toggleSelectAll() {
        const checkboxes = document.querySelectorAll('input[type="checkbox"][data-index]');
        const allSelected = this.selectedArticles.length === this.articles.length;

        checkboxes.forEach((checkbox, index) => {
            checkbox.checked = !allSelected;
            this.toggleArticleSelection(index, !allSelected);
        });

        this.updateDownloadButton();
    }

    /**
     * Atualiza estado do botão de download
     */
    updateDownloadButton() {
        const downloadBtn = document.getElementById('downloadBtn');
        downloadBtn.disabled = this.selectedArticles.length === 0;
        
        if (this.selectedArticles.length > 0) {
            downloadBtn.textContent = `⬇️ Baixar ${this.selectedArticles.length} Artigo(s)`;
        } else {
            downloadBtn.textContent = '⬇️ Baixar Selecionados';
        }
    }

    /**
     * Inicia login CAFe
     */
    async loginCAFe() {
        try {
            await cafeAuth.login();
            this.updateAuthUI();
        } catch (error) {
            alert(`Erro ao fazer login: ${error.message}`);
        }
    }

    /**
     * Faz logout
     */
    logoutCAFe() {
        if (confirm('Tem certeza que deseja fazer logout?')) {
            cafeAuth.logout();
            this.updateAuthUI();
        }
    }

    /**
     * Atualiza UI de autenticação
     */
    updateAuthUI() {
        const loginBtn = document.getElementById('loginCafeBtn');
        const userInfo = document.getElementById('userInfo');
        const userName = document.getElementById('userName');

        if (cafeAuth.isLoggedIn()) {
            loginBtn.style.display = 'none';
            userInfo.classList.remove('hidden');
            const user = cafeAuth.getUserInfo();
            userName.textContent = `👤 ${user.name} (${user.email})`;
        } else {
            loginBtn.style.display = 'block';
            userInfo.classList.add('hidden');
        }
    }

    /**
     * Inicia download dos artigos selecionados
     */
    async startDownload() {
        if (this.selectedArticles.length === 0) {
            alert('Selecione ao menos um artigo para baixar');
            return;
        }

        const selectedArticles = this.selectedArticles.map(i => this.articles[i]);

        // Mostrar seção de progresso
        document.getElementById('downloadProgress').classList.remove('hidden');
        document.getElementById('downloadLog').innerHTML = '';

        // Fila de download
        articleDownloader.queueDownloads(selectedArticles);
        await articleDownloader.startDownloads();
    }

    /**
     * Atualiza barra de progresso
     */
    updateProgressBar(percentage) {
        const progressFill = document.getElementById('progressFill');
        const progressText = document.getElementById('progressText');

        progressFill.style.width = `${percentage}%`;
        progressText.textContent = `Progresso: ${Math.round(percentage)}%`;
    }

    /**
     * Adiciona entrada ao log de download
     */
    addLogEntry(level, message) {
        const log = document.getElementById('downloadLog');
        
        const entry = document.createElement('div');
        entry.className = `log-entry ${level}`;

        const icon = document.createElement('span');
        icon.className = 'log-icon';
        
        switch (level) {
            case 'success':
                icon.textContent = '✓';
                break;
            case 'error':
                icon.textContent = '✗';
                break;
            case 'warning':
                icon.textContent = '⚠';
                break;
            default:
                icon.textContent = 'ℹ';
        }

        const msg = document.createElement('span');
        msg.textContent = message;

        entry.appendChild(icon);
        entry.appendChild(msg);
        log.appendChild(entry);

        // Auto-scroll para o final
        log.scrollTop = log.scrollHeight;
    }
}

// Inicializar aplicação quando DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
});
