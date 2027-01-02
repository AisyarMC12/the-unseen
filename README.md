# THE UNSEEN — Minecraft Bedrock Horror Add-on

**Author:** AisyarMC12  
**Target:** Minecraft Bedrock 1.26.70 (Android target; device testing still required)  
**Style:** Psychological, survival, analog, and cosmic horror  
**Intensity:** Balanced  
**World compatibility:** Existing survival worlds

THE UNSEEN is a suspense-focused horror add-on. It builds tension through atmosphere, mystery, distant sightings, and carefully paced encounters rather than graphic content.

## Project structure

- `THE_UNSEEN_BP/` — gameplay data and entity behavior.
- `THE_UNSEEN_RP/` — textures, geometry, render controllers, and language assets.

Keep pack UUIDs stable between updates and increase pack versions when publishing releases.

## Current implementation

### The Watcher

The first entity is a tall, narrow humanoid with a pale, expressionless face, dim amber eyes, long arms, and a dark weathered texture.

- Behavior: passive look-at-player behavior; no attack behavior.
- Natural spawning: enabled at low frequency in dark surface areas (light level 0–7) and completely dark underground areas; Easy, Normal, or Hard difficulty only. Spawn groups are limited to one Watcher, with a local density cap of one.
- Summon command:

```mcfunction
/summon theunseen:watcher
```

The revised geometry and texture are designed for a low-cost, block-style appearance. They have passed repository-level file checks only; the model, UV layout, and appearance still require an in-game test.

### Pengusir (first crafting item)

- Custom item identifier: `theunseen:pengusir`.
- Shaped crafting recipe at a crafting table: one iron ingot above one coal above one stick.
- Shaped crafting recipe at a crafting table: one iron ingot, one coal, and one stick in a vertical column.
- Its one-day timer starts the first time the individual item is held in the main hand. It lasts 24,000 world ticks (one Minecraft day), including while put away, as long as the world is running and its game time advances.
- When expired, it is removed from the main hand the next time it is checked.
- The timer is implemented with item dynamic properties and the stable `@minecraft/server` 2.8.0 API. The Watcher protection and day-9 hunt behavior are still separate features and are not implemented by this timer script.

## First import and test

1. Back up a test world.
2. Import the generated `THE_UNSEEN.mcaddon` or install both `.mcpack` files.
3. Activate **THE UNSEEN - Resources** and **THE UNSEEN - Behavior**.
4. Explore dark areas at night and underground on Easy, Normal, or Hard to wait for a rare natural encounter. You can still use the summon command above for a direct visual test.
5. Check the entity's model, face, texture alignment, scale, spawn egg, and natural spawn behavior.

## Compatibility and testing

The manifests target Minecraft Bedrock 1.26.70. Android and in-game compatibility have not yet been verified. The build workflow validates manifests, matching entity identifiers, geometry JSON, and the PNG signature; a successful build is not proof of runtime compatibility.

The Pengusir timer uses the stable Script API dependency `@minecraft/server` 2.8.0; no Beta APIs experiment is intended. Runtime compatibility still needs an in-game test.

## License

MIT. See [LICENSE](LICENSE).
