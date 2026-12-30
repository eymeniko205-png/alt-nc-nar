'use strict';

const http = require('http');
const next = require('next');

const dev = process.env.NODE_ENV !== 'production';
const hostname = process.env.HOST || '127.0.0.1';
const port = Number(process.env.PORT || 8124);

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = http.createServer((req, res) => {
    handle(req, res);
  });

  server.listen(port, hostname, () => {
    console.log('==========================================================');
    console.log('  Altınçınar Eğitim Kurumları — React + Node.js Sunucusu');
    console.log(`  Adres    : http://${hostname}:${port}`);
    console.log('  Telefon  : 0501 226 21 25 (Keçiören Subayevleri)');
    console.log(`  Mod      : ${dev ? 'Geliştirme (Dev)' : 'Üretim (Production)'}`);
    console.log(`  Node.js  : ${process.version}`);
    console.log('==========================================================');
  });

  process.on('SIGINT', () => {
    console.log('\nSunucu kapatılıyor...');
    server.close(() => process.exit(0));
  });
});
