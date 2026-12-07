// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { defineEvent } from "../../../../src/loader.ts";

export default defineEvent({
  name: "memberJoin",
  run: async () => {
    throw new Error("listener boom");
  },
});
