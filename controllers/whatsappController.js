const whatsappService = require("../services/whatsappService");

const sendWhatsAppMessage = async (req, res) => {
  try {
    const number = "919068051876";

    for (let i = 1; i <= 10; i++) {
      await whatsappService.sendMessage(
        number,
        `Bhai sunn yrr eek kaam h`
      );

      // 2 second delay
      await new Promise((resolve) =>
        setTimeout(resolve, 2000)
      );
    }

    res.status(200).json({
      success: true,
      message: "Messages Sent Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  sendWhatsAppMessage,
};