const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");

const client = new Client({
  authStrategy: new LocalAuth(),
});

client.on("qr", (qr) => {
  console.log("\nScan QR Code:\n");
  qrcode.generate(qr, {
    small: true,
  });
});

client.on("ready", () => {
  console.log("WhatsApp Connected");
});

client.on("authenticated", () => {
  console.log("WhatsApp Authenticated");
});

client.on("disconnected", () => {
  console.log("WhatsApp Disconnected");
});

client.initialize();

module.exports = client;