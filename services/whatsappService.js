const client = require("../config/whatsappClient");

const sendMessage = async (number, message) => {
  try {
    const chatId = `${number}@c.us`;

    const response = await client.sendMessage(
      chatId,
      message
    );

    return response;
  } catch (error) {
    throw error;
  }
};

module.exports = {
  sendMessage,
};