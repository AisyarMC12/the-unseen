import { EquipmentSlot, EntityComponentTypes } from "@minecraft/server";

export const PENGUSIR_ID = "theunseen:pengusir";
export const PENGUSIR_LIFETIME_TICKS = 24000;
const EXPIRES_AT_KEY = "theunseen:expires_at";

export function getPengusirStatus(player) {
  const equippable = player.getComponent(EntityComponentTypes.Equippable);
  if (!equippable) return "not-held";

  const heldItem = equippable.getEquipment(EquipmentSlot.Mainhand);
  if (!heldItem || heldItem.typeId !== PENGUSIR_ID) return "not-held";

  const now = player.dimension.world.getAbsoluteTime();
  let expiresAt = heldItem.getDynamicProperty(EXPIRES_AT_KEY);

  // The one-day timer starts the first time this individual item is held.
  if (typeof expiresAt !== "number") {
    expiresAt = now + PENGUSIR_LIFETIME_TICKS;
    heldItem.setDynamicProperty(EXPIRES_AT_KEY, expiresAt);
    equippable.setEquipment(EquipmentSlot.Mainhand, heldItem);
    player.sendMessage("§ePengusir aktif. Daya tahannya: 1 hari Minecraft.");
  }

  if (now >= expiresAt) {
    equippable.setEquipment(EquipmentSlot.Mainhand, undefined);
    player.sendMessage("§cPengusir telah habis masa berlakunya.");
    return "expired";
  }

  return "active";
}

export function isHoldingActivePengusir(player) {
  return getPengusirStatus(player) === "active";
}
