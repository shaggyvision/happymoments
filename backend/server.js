
const express = require('express');
const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode');

const app = express();

const client = new Client({
  authStrategy: new LocalAuth()
});

client.on('qr', async (qr) => {
  const qrImage = await qrcode.toDataURL(qr);
  console.log('Escanea el QR');
  console.log(qrImage);
});

client.on('ready', () => {
  console.log('WhatsApp conectado');
});

client.initialize();

app.get('/', (req,res)=>{
  res.send('Happy Moments Backend Online');
});

app.listen(3001, ()=>{
  console.log('Servidor iniciado');
});
