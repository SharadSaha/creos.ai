import "dotenv/config";
import { createApp } from "./app";
import { env } from "./config/env";

const port = env.PORT;

createApp().listen(port, () => {
  console.log(`API running on port ${port}`);
});
