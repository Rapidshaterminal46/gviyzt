// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { defineCommand } from "../../../src/index.ts";

export default defineCommand({
  name: "ping",
  description: "Check the bot is alive",
  run: (ctx) => ctx.reply("pong"),
});
