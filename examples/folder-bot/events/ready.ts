// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { defineEvent } from "../../../src/index.ts";

export default defineEvent({
  name: "ready",
  once: true,
  run: (client) => console.log(`Logged in as ${client.user?.username}. Try !ping`),
});
