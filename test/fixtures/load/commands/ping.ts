// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { defineCommand } from "../../../../src/loader.ts";

export default defineCommand({
  name: "ping",
  description: "Pong",
  run: (ctx) => ctx.reply("pong"),
});
