import { system, world } from "@minecraft/server";
import { getPengusirStatus } from "./pengusir.js";

// Check once per second. The timer itself uses absolute world ticks,
// so putting the item away or leaving the world does not pause its lifetime.
system.runInterval(() => {
  for (const player of world.getAllPlayers()) {
    try {
      getPengusirStatus(player);
    } catch (error) {
      // Keep one player's temporary equipment error from stopping the loop.
      console.warn("[THE UNSEEN] Pengusir check failed:", error);
    }
  }
}, 20);
