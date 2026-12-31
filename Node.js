const fs = require('node:fs');
const { X509Certificate } = require('node:crypto');

// 1. Leer el archivo como texto o buffer
const certPem = fs.readFileSync('./home/ssl/CA-bundle/_.certkit.io', 'utf8');

// 2. Opcional: Inspeccionar los datos del certificado (emisor, fechas, clave pública)
const x509 = new X509Certificate(certPem);

console.log('Sujeto:', x509.subject);
console.log('Válido hasta:', x509.validTo);
console.log('Clave pública:', x509.publicKey.export({ type: 'spki', format: 'pem' }));
