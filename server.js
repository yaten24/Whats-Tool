const express = require("express");
const cors = require("cors");

require("./config/whatsappClient");

const whatsappRoutes = require(
  "./routes/whatsappRoutes"
);

const errorHandler = require(
  "./middleware/errorHandler"
);

const app = express();

app.use(cors());

app.use(express.json());

app.use(
  "/api/whatsapp",
  whatsappRoutes
);

app.use(errorHandler);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(
    `Server Running On Port ${PORT}`
  );
});