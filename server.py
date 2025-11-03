#!/usr/bin/env python3
import http.server
import socketserver
import os
from urllib.parse import urlparse

PORT = 5000

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        # Disable caching
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.send_header('Pragma', 'no-cache')
        self.send_header('Expires', '0')
        super().end_headers()
    
    def do_GET(self):
        # Serve config.js with environment variables injected
        if self.path == '/config.js':
            self.send_response(200)
            self.send_header('Content-type', 'application/javascript')
            self.end_headers()
            
            config_content = f"""// Environment configuration
window.ENV = {{
    SUPABASE_URL: '{os.getenv('SUPABASE_URL', '')}',
    SUPABASE_ANON_KEY: '{os.getenv('SUPABASE_ANON_KEY', '')}'
}};
"""
            self.wfile.write(config_content.encode())
            return
        
        # Default file serving
        super().do_GET()

with socketserver.TCPServer(("0.0.0.0", PORT), MyHTTPRequestHandler) as httpd:
    print(f"Server running at http://0.0.0.0:{PORT}/")
    httpd.serve_forever()
