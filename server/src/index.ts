import { createApp } from "./app.js";
import { TaskStore } from "./tasks.js";

const port = Number(process.env.PORT ?? 3001);

const store = new TaskStore();
store.seed([
  "Set up the Cloud Agent environment",
  "Run the app end to end",
  "Ship it",
]);

const app = createApp(store);

app.listen(port, () => {
  console.log(`[server] Tasks API listening on http://localhost:${port}`);
});
