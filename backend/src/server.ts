import "dotenv/config";

import express from "express";

import { router } from "./routes";
import { errorHandlerMiddleware } from "./middlewares/error-handler-middleware";
import { configureOrderObservers } from "./observers/order-status-observer";

async function main() {

  const PORT = process.env.PORT || 3001;

  configureOrderObservers()

  const server = express();

  server.use(express.json());

  server.use("/api/v1", router);

  server.use(errorHandlerMiddleware);

  server.listen(PORT, () => {
    console.log(`-> Server is running on port ${PORT}`);
  });
}

main();