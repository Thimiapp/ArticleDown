// Autenticação via CAFe (Comunidade Acadêmica Federada)
class CAFeAuth {
    constructor() {
        this.isAuthenticated = false;
        this.userInfo = null;
        this.accessToken = null;
        this.cafeEndpoint = 'https://idp.rnp.br/idp/profile/SAML2/Redirect/SSO';
        this.loadFromStorage();
    }

    /**
     * Inicia processo de autenticação via CAFe
     */
    async login() {
        try {
            // Para segurança, sempre usar simulação em localhost
            // Em produção com HTTPS, usar integração SAML2 real
            this.simulateCAFeLogin();
        } catch (error) {
            console.error('Erro ao fazer login via CAFe:', error);
            throw error;
        }
    }

    /**
     * Simula login CAFe para desenvolvimento
     */
    simulateCAFeLogin() {
        // Simular diálogo de login
        const email = prompt('Digite seu email CAFe (simulação):\nEx: seu.nome@instituicao.br');
        
        if (!email) return;

        this.userInfo = {
            email: email,
            name: email.split('@')[0].replace('.', ' '),
            institution: email.split('@')[1],
            loginTime: new Date().toISOString()
        };

        this.isAuthenticated = true;
        this.accessToken = 'mock_token_' + Date.now();
        
        this.saveToStorage();
        this.notifyLoginSuccess();
    }

    /**
     * Redireciona para CAFe (em produção)
     * 
     * NOTA: Esta função é mantida para referência apenas.
     * Em um servidor real com HTTPS, substituir pela implementação SAML2 correta
     */
    redirectToCAFe() {
        // Esta funcionalidade só funciona em domínios reais com HTTPS
        // Não funciona em localhost ou com redirecionamentos HTTP inseguros
        
        console.warn('redirectToCAFe requer HTTPS e domínio real.');
        console.warn('Para testes, use a autenticação simulada.');
        
        // Código comentado - usar apenas em produção:
        /*
        const returnUrl = encodeURIComponent(window.location.href);
        const samlRequest = this.generateSAMLRequest();
        window.location.href = `${this.cafeEndpoint}?SAMLRequest=${samlRequest}&RelayState=${returnUrl}`;
        */
    }

    /**
     * Gera requisição SAML2 (simplificado)
     */
    generateSAMLRequest() {
        // Em produção, seria gerado corretamente
        return btoa('SAML_REQUEST_MOCK');
    }

    /**
     * Faz logout
     */
    logout() {
        this.isAuthenticated = false;
        this.userInfo = null;
        this.accessToken = null;
        this.clearStorage();
    }

    /**
     * Verifica se está autenticado
     */
    isLoggedIn() {
        return this.isAuthenticated && this.accessToken;
    }

    /**
     * Obtém token para requisições autenticadas
     */
    getAccessToken() {
        return this.accessToken;
    }

    /**
     * Obtém informações do usuário
     */
    getUserInfo() {
        return this.userInfo;
    }

    /**
     * Salva dados de sessão no localStorage
     */
    saveToStorage() {
        localStorage.setItem('cafe_authenticated', JSON.stringify({
            isAuthenticated: this.isAuthenticated,
            userInfo: this.userInfo,
            accessToken: this.accessToken,
            timestamp: Date.now()
        }));
    }

    /**
     * Carrega dados de sessão do localStorage
     */
    loadFromStorage() {
        const stored = localStorage.getItem('cafe_authenticated');
        if (stored) {
            try {
                const data = JSON.parse(stored);
                // Verificar se a sessão ainda é válida (24 horas)
                const isExpired = Date.now() - data.timestamp > 24 * 60 * 60 * 1000;
                
                if (!isExpired) {
                    this.isAuthenticated = data.isAuthenticated;
                    this.userInfo = data.userInfo;
                    this.accessToken = data.accessToken;
                } else {
                    this.clearStorage();
                }
            } catch (error) {
                console.warn('Erro ao carregar dados de autenticação:', error);
                this.clearStorage();
            }
        }
    }

    /**
     * Limpa dados de sessão
     */
    clearStorage() {
        localStorage.removeItem('cafe_authenticated');
    }

    /**
     * Notifica sucesso do login
     */
    notifyLoginSuccess() {
        const event = new CustomEvent('cafeLoginSuccess', {
            detail: { userInfo: this.userInfo }
        });
        window.dispatchEvent(event);
    }

    /**
     * Retorna header de autorização para requisições
     */
    getAuthHeaders() {
        if (!this.isLoggedIn()) {
            return {};
        }

        return {
            'Authorization': `Bearer ${this.accessToken}`,
            'X-CAFe-Authenticated': 'true',
            'X-User-Email': this.userInfo?.email || ''
        };
    }

    /**
     * Valida acesso a um provedor (plataforma paga)
     */
    async validateProviderAccess(providerDomain) {
        if (!this.isLoggedIn()) {
            throw new Error('Usuário não autenticado');
        }

        // Simulação: verificar se o provedor é acessível via CAFe
        const cafeProviders = [
            'sciencedirect.com',
            'springerlink.com',
            'wiley.com',
            'tandfonline.com',
            'sagepub.com',
            'jstor.org',
            'cambridge.org',
            'oxfordacademic.com'
        ];

        return cafeProviders.some(provider => providerDomain.includes(provider));
    }
}

// Instância global
const cafeAuth = new CAFeAuth();
