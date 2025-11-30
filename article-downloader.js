// Sistema de download de artigos
class ArticleDownloader {
    constructor() {
        this.downloadQueue = [];
        this.isDownloading = false;
        this.cancelDownload = false;
    }

    /**
     * Adiciona artigos à fila de download
     */
    queueDownloads(articles) {
        this.downloadQueue = articles;
    }

    /**
     * Inicia download dos artigos selecionados
     */
    async startDownloads() {
        if (this.isDownloading) return;

        this.isDownloading = true;
        this.cancelDownload = false;

        const totalArticles = this.downloadQueue.length;
        let successCount = 0;
        let errorCount = 0;

        this.logDownload('info', `Iniciando download de ${totalArticles} artigo(s)...`);

        for (let i = 0; i < this.downloadQueue.length; i++) {
            if (this.cancelDownload) {
                this.logDownload('warning', 'Download cancelado pelo usuário');
                break;
            }

            const article = this.downloadQueue[i];
            const progress = ((i + 1) / totalArticles) * 100;

            try {
                await this.downloadArticle(article, i + 1, totalArticles);
                successCount++;
                this.logDownload('success', `✓ "${article.title}" baixado com sucesso`);
            } catch (error) {
                errorCount++;
                this.logDownload('error', `✗ Erro ao baixar "${article.title}": ${error.message}`);
            }

            this.updateProgress(progress);
        }

        this.isDownloading = false;
        this.logDownload('info', `Download finalizado: ${successCount} sucesso(s), ${errorCount} erro(s)`);
    }

    /**
     * Baixa um artigo individual
     */
    async downloadArticle(article, index, total) {
        let url = article.url;

        // Se for DOI, construir URL de acesso
        if (!url && article.doi) {
            url = `https://doi.org/${article.doi}`;
        }

        if (!url) {
            throw new Error('URL ou DOI não disponível');
        }

        // Verificar se é plataforma paga e se usuário está autenticado
        if (this.isPaidPlatform(url) && !cafeAuth.isLoggedIn()) {
            throw new Error('Acesso a plataforma paga requer login via CAFe');
        }

        // Tentar diferentes métodos de acesso
        await this.fetchArticle(article, url);
    }

    /**
     * Verifica se é uma plataforma paga
     */
    isPaidPlatform(url) {
        const paidDomains = [
            'sciencedirect.com',
            'springerlink.com',
            'wiley.com',
            'tandfonline.com',
            'sagepub.com',
            'jstor.org',
            'cambridge.org',
            'oxfordacademic.com'
        ];

        return paidDomains.some(domain => url.includes(domain));
    }

    /**
     * Busca e baixa o artigo
     */
    async fetchArticle(article, url) {
        // Opção 1: Tentar acesso via SciHub (para educação)
        if (this.canUseSciHub(article.doi)) {
            try {
                await this.downloadFromSciHub(article);
                return;
            } catch (error) {
                console.log('SciHub não disponível, tentando outros métodos');
            }
        }

        // Opção 2: Tentar acesso via DOI com CAFe
        if (article.doi && cafeAuth.isLoggedIn()) {
            try {
                await this.downloadViaCAFe(article);
                return;
            } catch (error) {
                console.log('Acesso via CAFe falhou');
            }
        }

        // Opção 3: Tentar acesso direto (arquivos abertos)
        try {
            await this.downloadDirect(article, url);
            return;
        } catch (error) {
            throw new Error('Não foi possível acessar o artigo');
        }
    }

    /**
     * Download direto da URL
     */
    async downloadDirect(article, url) {
        // Em desenvolvimento/localhost, usar fetch simples
        // Em produção, usar serviço proxy CORS se necessário
        
        try {
            const response = await fetch(url, {
                headers: cafeAuth.getAuthHeaders(),
                mode: 'cors',
                credentials: 'omit'
            });

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            const blob = await response.blob();
            this.saveFile(blob, this.generateFileName(article));
        } catch (error) {
            // Se falhar, tentar com proxy CORS
            const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`;
            const response = await fetch(proxyUrl);
            
            if (!response.ok) {
                throw new Error('Não foi possível baixar via proxy');
            }
            
            const data = await response.json();
            const blob = new Blob([data.contents], { type: 'application/pdf' });
            this.saveFile(blob, this.generateFileName(article));
        }
    }

    /**
     * Download via SciHub (para artigos com DOI)
     */
    async downloadFromSciHub(article) {
        if (!article.doi) {
            throw new Error('DOI não disponível para SciHub');
        }

        // SciHub URL (nota: domínio pode mudar)
        const sciHubUrl = `https://scihub.tw/${article.doi}`;

        const response = await fetch(sciHubUrl);
        if (!response.ok) {
            throw new Error('SciHub não acessível');
        }

        const blob = await response.blob();
        this.saveFile(blob, this.generateFileName(article));
    }

    /**
     * Download via CAFe
     */
    async downloadViaCAFe(article) {
        // Construir URL com autenticação CAFe
        const doiUrl = `https://doi.org/${article.doi}`;
        
        const headers = {
            ...cafeAuth.getAuthHeaders(),
            'Accept': 'application/pdf'
        };

        const response = await fetch(doiUrl, { headers });
        
        if (!response.ok) {
            throw new Error('Acesso negado via CAFe');
        }

        const blob = await response.blob();
        this.saveFile(blob, this.generateFileName(article));
    }

    /**
     * Verifica se pode usar SciHub
     */
    canUseSciHub(doi) {
        // SciHub funciona melhor com DOI
        return !!doi;
    }

    /**
     * Gera nome do arquivo
     */
    generateFileName(article) {
        let filename = article.title
            .toLowerCase()
            .replace(/[^\w\s-]/g, '')
            .replace(/\s+/g, '_')
            .substring(0, 50);

        if (article.year) {
            filename += `_${article.year}`;
        }

        return `${filename}.pdf`;
    }

    /**
     * Salva arquivo baixado
     */
    saveFile(blob, filename) {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }

    /**
     * Atualiza barra de progresso
     */
    updateProgress(percentage) {
        const event = new CustomEvent('downloadProgress', {
            detail: { progress: percentage }
        });
        window.dispatchEvent(event);
    }

    /**
     * Registra mensagem de download
     */
    logDownload(level, message) {
        const event = new CustomEvent('downloadLog', {
            detail: { level, message }
        });
        window.dispatchEvent(event);
    }

    /**
     * Cancela downloads em andamento
     */
    cancelDownloads() {
        this.cancelDownload = true;
    }
}

// Instância global
const articleDownloader = new ArticleDownloader();
