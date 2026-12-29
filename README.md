# THE UNSEEN — Minecraft Bedrock Horror Add-on

**Author:** AisyarMC12  
**Target:** Minecraft Bedrock 1.26.70 (Android target; device testing still required)  
**Style:** Mixed horror — psychological, survival, analog, and cosmic  
**Intensity:** Balanced  
**World compatibility:** Existing survival worlds  
**Scaffold version:** 0.1.0

THE UNSEEN is a suspense-focused horror add-on for Bedrock survival worlds. It aims to make familiar places feel strange through atmosphere, mystery, unusual events, and carefully paced encounters.

## Project structure

- `THE_UNSEEN_BP/` — Behavior Pack: gameplay data, entities, functions, structures, and related systems.
- `THE_UNSEEN_RP/` — Resource Pack: textures, models, animations, particles, sounds, and language files.

The Behavior Pack declares a dependency on the Resource Pack. Keep the UUIDs stable when updating these packs; increase their version numbers when publishing updates.

## Current status

This repository currently contains the initial pack scaffold only. No entities, horror events, or gameplay mechanics have been implemented yet.

## First import and test

1. Download or clone this repository.
2. Package each pack folder separately as a `.mcpack`, or copy it into the corresponding Minecraft development pack directory.
3. Back up an existing test world before enabling the packs.
4. Activate **THE UNSEEN - Resources** under Resource Packs.
5. Activate **THE UNSEEN - Behavior** under Behavior Packs.
6. Enter the test world and check that both packs load without manifest errors.

The scaffold intentionally does not require experimental toggles or Script API.

## Compatibility note

The manifests use stable `format_version: 2` and `min_engine_version: [1, 26, 70]`. The add-on has not yet been tested in Minecraft 1.26.70 or on Android. Confirm the exact game build on the target device before treating compatibility as verified.

## Design direction

- Balanced pacing: build suspense before dangerous encounters.
- Existing-world friendly: avoid replacing world generation or changing player progress in the initial implementation.
- Android-conscious: keep textures, audio, entity counts, and effects lightweight.
- Non-graphic horror: rely on atmosphere, mystery, sound, and unusual events.

## License

The project is licensed under the MIT License. See [LICENSE](LICENSE).

## First entity: The Watcher

The initial Watcher asset set is now included:

- Behavior definition: `THE_UNSEEN_BP/entities/the_watcher.json`
- Spawn rules: `THE_UNSEEN_BP/spawn_rules/the_watcher.json` (natural spawning is intentionally disabled for this first test)
- Client entity, geometry, render controller, and PNG texture in `THE_UNSEEN_RP/`
- English display name and spawn-egg label

For a controlled test world, activate both packs and use:

```mcfunction
/summon theunseen:watcher
```

The Watcher currently has a passive, look-at-player behavior and no attack behavior. Its appearance and in-game behavior still need testing in Bedrock 1.26.70; this repository update is not a verified game test.

