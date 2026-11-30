# Comic ink artwork

Keep the original abstract look: angular silhouettes, thick black edges, large areas of solid shadow, slit eyes and flat colours. The existing home-screen figures are the style reference. Avoid gradients, realistic anatomy, elaborate scenery and surface rendering.

The extra art should tell a joke through scale, staging and one recognisable prop. A dragon faces a mountain of tax forms; a goose claims a judge's bench; an embarrassed kraken wears swimming aids. Keep the gag legible inside a 320-pixel-wide phone panel.

## Current cleanup workflow — November 12, 2026

The original angular artwork is the approved direction. Earlier automated cleanup attempts have not been accepted. Use the editable original-master pack at `/Users/me/Documents/ChatGPT/Side Quest Simulator/outputs/master-art-handoff/`, starting with `START_HERE.md` and `ILLUSTRATOR_BRIEF.md`.

The next art step is an illustrator-led calibration of four complete examples: orc barbarian, lich, dragon and goose courtroom. Review hands, grips, faces, teeth, shadows and overlaps together at phone size. Once that treatment is accepted, edit the shared bodies, heads and actor masters, then inspect the linked variants and scenes. Preserve existing unapproved working-tree changes until approved artwork is ready to integrate; the pack is extracted from the original source revision and does not approve those changes.

## Clarity criteria

The original angular, funky drawings are the approved style. The developer rejected smoother redesigns, detailed storybook art, polished animation, clay renders and rounded pictogram replacements. Improve the existing drawings directly.

- Retain each drawing's silhouette, palette, thick mitered edges, flat fills and large black shadows.
- Give visible arms deliberate endings and recognisable hands, with pose-specific wrists, thumbs and grips. Check deliberately concealed hands in context.
- Keep weapon blades, hats and reaction poses inside the card frame across all ancestries. Fit the portrait when needed without stretching the drawing.
- Remove accidental duplicate props and separate unintended overlaps. Preserve deliberate occlusion, such as hands behind shields or bodies behind a desk.
- Review eyes, mouth, jaw and tooth placement as one face, retaining the half-shadow character and graphic simplicity.
- Review reused actors in their quest panels as well as alone. A repair must work at phone size.

Bounds-fitting, hand patches and scene changes from the earlier cleanup trials remain unapproved. SVG validity and automated coverage establish technical correctness; they do not establish that the artwork reads well or meets the user's visual expectations.

## Where it lives

- `src/art/ink.ts`: shared palette, angular shapes, shadows and SVG instance identifiers.
- `src/art/creatures.ts`: card illustrations and revised story actors. Each also exposes its actor without the surrounding card.
- `src/art/heroes.ts`: the original 56 class/ancestry portraits, with optional `triumphant` and `disaster` reactions. Neutral is still the default.
- `src/art/cast.ts`: all 14 quest givers and eight rivals. A rival keeps the same portrait in the season log, road encounters and showdown.
- `src/art/panels.ts`: 19 quest panels, ten additional scene variations, and three rival encounters. Panels use a 240 × 120 viewBox and the same original actors.
- `src/art/Art.tsx`: SVG rendering; panels scale to the available width without cropping or stretching.

## Adding a quest panel

Add an entry to `QUEST_PANELS` keyed by the objective ID. Use `panel(label, backdropColour, discColour, drawing)` and compose a few actors with `actor(...)` or `giver(...)`, plus one or two bold props. `label` describes the visual joke for screen readers; captions and story text stay outside the SVG.

Authored story scenes automatically inherit their objective's panel. Add an entry to `SCENE_PANELS` keyed by scene ID when a particular beat needs a different illustration. Ordinary road cards keep their original portrait art. New objectives without bespoke panels still fall back to their configured card art; the coverage test flags missing quest panels before release.

When repeating an actor inside one SVG, give each instance unique clip-path identifiers with `instance(...)`. The staging helper does this automatically. Reusing a rival in their own painted portrait must not redirect one character's shadow to another character's outline.

## Review

`artwork-preview.png` shows representative panels, recurring characters and reactions. `art-catalogue.png` shows every quest's main panel. `artwork-in-game.jpg` shows the actual mobile-width web UI.

Automated coverage checks include all quests, authored story routes, givers, rivals and clip-path references. The 56 neutral hero drawings preserve the original home-screen style. Six weaker creature drawings are replaced in `storyActors.ts`; the duck and courtroom goose have their own silhouettes. The chef and plumber use their own props. Scene variants show the curb, flooded street, goldfish, knight’s repair bill and pool noodle at the appropriate story beat. The 112 hero reaction variants and the new illustrations are rendered to check SVG validity. Phone-size browser checks verify the illustrations alongside the complete prose and fixed actions.

## Story and layout constraints

Quest prose and UI use American English. The Dungeon Master keeps a dry British voice. Artwork follows the actual obstacle described in the scene, rather than adding an unrelated joke. Keep silhouettes recognizable at a compact panel size; avoid square eye stalks, overlapping expressions and using a wizard goose as a courtroom client.
