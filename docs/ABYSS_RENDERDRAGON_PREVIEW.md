# THE UNSEEN: ABYSS — RenderDragon Preview

**Status:** design/specification preview — no compiled shader is included yet.

## Goal

Create a lightweight, horror-atmosphere RenderDragon shader for Minecraft Bedrock Android 1.26.70. The visual direction is inspired by the mood of Spooky Visuals, not by its Vibrant Visuals implementation.

## Non-goals

- Do not use Vibrant Visuals or deferred-rendering-only features.
- Do not claim that a resource-pack JSON file alone is a working RenderDragon shader.
- Do not ship an empty, placeholder, or unrelated `material.bin`.
- Do not change the stable `main` branch while preview work is in progress.

## Visual direction

- Global restrained, desaturated color grading with cool blue-gray shadows.
- Darker, atmospheric nights while keeping basic navigation readable.
- Subtle fog mood where the selected RenderDragon material pipeline supports it.
- Warm amber highlights for lamps and selected light sources where supported.
- Distinct but coherent mood for Overworld, Nether, and End.
- Android-friendly performance: avoid expensive effects unless the target loader and device can support them.

## Technical packaging

A genuine legacy/forward RenderDragon shader requires compiled material binaries compatible with the target Minecraft renderer and loader. The binary is not interchangeable with a Vibrant Visuals pack and cannot be safely fabricated from a placeholder file.

The intended distribution is one combined `THE_UNSEEN_ABYSS.mcaddon`: the existing Behavior Pack plus Resource Pack, with verified shader material assets included in the Resource Pack only after a real binary has been built and tested. The add-on does not install or bundle Levi, MBL2, Draco, or Fuse.

## Compatibility matrix

| Target | Status |
|---|---|
| Minecraft Bedrock 1.26.70 Android | Target only; runtime test pending |
| Levi Launcher | User's intended launch environment; test pending |
| MBL2 / Draco via Fuse | Intended loader environment; exact compatibility test pending |
| Non-Vibrant Visuals RenderDragon path | Required design constraint |
| Overworld / Nether / End | Visual targets; not implemented yet |

## Preview milestones

1. Confirm the target loader's accepted RenderDragon material format for Bedrock 1.26.70.
2. Build a minimal forward RenderDragon material from a known-compatible source/toolchain.
3. Validate it on the exact Android + Fuse setup before adding visual effects.
4. Iterate color mood, night atmosphere, fog, and dimension treatment.
5. Add only verified assets to the Resource Pack and combined add-on package.
6. Run pack structure checks and record separate in-game test results.

## Important distinction

Repository CI can validate JSON, pack structure, and packaging. It cannot prove that a RenderDragon material binary loads or renders correctly in Minecraft. Runtime testing on the target Android setup is required.
