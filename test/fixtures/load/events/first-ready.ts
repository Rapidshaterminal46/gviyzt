// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { defineEvent } from "../../../../src/loader.ts";
import { log } from "../log.ts";

export default defineEvent({
  name: "reconnected",
  once: true,
  run: ({ gapMs }) => {
    log.push(`reconnected after ${gapMs}`);
  },
});
