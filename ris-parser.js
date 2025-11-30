// Parser para arquivos RIS (Reference Information System)
class RISParser {
    /**
     * Analisa conteúdo de um arquivo RIS
     * @param {string} content - Conteúdo do arquivo RIS
     * @returns {Array} Array de objetos com informações dos artigos
     */
    static parse(content) {
        const articles = [];
        const entries = content.split('\n\n').filter(e => e.trim());

        entries.forEach((entry, index) => {
            const article = this.parseEntry(entry);
            if (article && Object.keys(article).length > 0) {
                articles.push(article);
            }
        });

        return articles;
    }

    /**
     * Analisa uma entrada individual de RIS
     * @param {string} entry - Uma entrada RIS completa
     * @returns {Object} Objeto com dados do artigo
     */
    static parseEntry(entry) {
        const article = {
            id: Date.now() + Math.random(), // ID único
            type: 'JOUR', // Padrão é artigo de jornal
            title: '',
            authors: [],
            year: '',
            journal: '',
            volume: '',
            issue: '',
            pages: '',
            doi: '',
            url: '',
            abstract: '',
            keywords: [],
            rawFields: {}
        };

        const lines = entry.split('\n');

        lines.forEach(line => {
            if (!line.trim()) return;

            const match = line.match(/^(\w+)\s*-\s*(.*)$/);
            if (!match) return;

            const [, tag, value] = match;
            const trimmedValue = value.trim();

            // Mapear campos RIS padrão
            switch (tag) {
                case 'TY': // Type
                    article.type = trimmedValue;
                    break;
                case 'TI': // Title
                    article.title = trimmedValue;
                    break;
                case 'AU': // Author
                    if (trimmedValue) {
                        article.authors.push(trimmedValue);
                    }
                    break;
                case 'PY': // Publication Year
                    article.year = trimmedValue;
                    break;
                case 'JO': // Journal
                    article.journal = trimmedValue;
                    break;
                case 'VL': // Volume
                    article.volume = trimmedValue;
                    break;
                case 'IS': // Issue
                    article.issue = trimmedValue;
                    break;
                case 'SP': // Start Page
                    article.pages = trimmedValue;
                    break;
                case 'EP': // End Page
                    if (trimmedValue) {
                        article.pages += `-${trimmedValue}`;
                    }
                    break;
                case 'DO': // DOI
                    article.doi = trimmedValue;
                    break;
                case 'UR': // URL
                    article.url = trimmedValue;
                    break;
                case 'AB': // Abstract
                    article.abstract = trimmedValue;
                    break;
                case 'KW': // Keywords
                    if (trimmedValue) {
                        article.keywords.push(trimmedValue);
                    }
                    break;
                default:
                    // Armazenar outros campos
                    article.rawFields[tag] = trimmedValue;
            }
        });

        return article;
    }

    /**
     * Formata informações do artigo para exibição
     * @param {Object} article - Objeto do artigo
     * @returns {Object} Objeto formatado para UI
     */
    static formatForDisplay(article) {
        const authorsStr = article.authors.length > 0 
            ? article.authors.slice(0, 3).join(', ') + (article.authors.length > 3 ? ' et al.' : '')
            : 'Autor desconhecido';

        const citation = [
            authorsStr,
            article.year ? `(${article.year})` : '',
            article.title,
            article.journal ? `${article.journal}` : '',
            article.volume ? `${article.volume}` : '',
            article.issue ? `(${article.issue})` : '',
            article.pages ? `pp. ${article.pages}` : ''
        ].filter(Boolean).join(' - ');

        return {
            ...article,
            authorsDisplay: authorsStr,
            citation: citation
        };
    }

    /**
     * Valida se um artigo possui informações suficientes
     * @param {Object} article - Objeto do artigo
     * @returns {boolean} True se válido
     */
    static isValid(article) {
        return article.title && (article.url || article.doi);
    }
}
