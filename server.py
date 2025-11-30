#!/usr/bin/env python3
"""
Servidor local para ArticleDown
Execute: python server.py
Acesse: http://localhost:8000
"""

import http.server
import socketserver
import os
import sys
from pathlib import Path

PORT = 8000


class CORSRequestHandler(http.server.SimpleHTTPRequestHandler):
    """Handler HTTP com suporte a CORS e CSP"""
    
    def end_headers(self):
        """Adiciona headers de CORS e CSP"""
        # CORS Headers
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-CAFe-Authenticated')
        
        # CSP relaxado para desenvolvimento
        csp = (
            "default-src 'self' https:; "
            "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.jsdelivr.net; "
            "style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; "
            "font-src 'self' https: data:; "
            "img-src 'self' data: https:; "
            "connect-src 'self' https: http:; "
            "frame-ancestors 'self' https://idp.rnp.br"
        )
        self.send_header('Content-Security-Policy', csp)
        
        # Headers de segurança
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.send_header('X-Frame-Options', 'SAMEORIGIN')
        self.send_header('X-XSS-Protection', '1; mode=block')
        
        super().end_headers()
    
    def do_OPTIONS(self):
        """Manipula requisições OPTIONS para CORS preflight"""
        self.send_response(200)
        self.end_headers()
    
    def log_message(self, format, *args):
        """Customiza mensagens de log"""
        sys.stderr.write("[%s] %s\n" % (self.log_date_time_string(), format % args))


def main():
    """Inicia o servidor HTTP local"""
    
    # Mudar para o diretório do script
    script_dir = Path(__file__).parent
    os.chdir(script_dir)
    
    # Criar servidor com handler customizado
    with socketserver.TCPServer(("", PORT), CORSRequestHandler) as httpd:
        print(f"""
╔════════════════════════════════════════════════════════════╗
║                    ARTICLEDOWN SERVER                      ║
╠════════════════════════════════════════════════════════════╣
║                                                            ║
║  🚀 Servidor iniciado com sucesso!                        ║
║                                                            ║
║  📍 URL: http://localhost:{PORT}                      ║
║  📁 Diretório: {str(script_dir)}    ║
║                                                            ║
║  ✅ Seu app está pronto para uso!                         ║
║                                                            ║
║  💡 Dica: Para usar o arquivo de exemplo:                 ║
║     1. Clique na área de upload                           ║
║     2. Selecione o arquivo 'exemplo.ris'                  ║
║     3. Escolha os artigos que deseja baixar               ║
║                                                            ║
║  🛑 Para parar o servidor: Pressione Ctrl+C               ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
        """)
        
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n\n⏹️  Servidor parado.")
            sys.exit(0)


if __name__ == "__main__":
    main()
