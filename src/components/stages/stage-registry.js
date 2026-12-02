// Stage registry
//
// Add / remove stage "types" here.
// Each key in STAGES is a stage "type" you can reference from config.js.
// Example (in config.js):
//   { type: "stage", stage: "AreaReveal", ... }
//
// Only the stages this piece uses are registered. The template's gallery,
// plain-text and plain-image stages and the loss piece's world map were
// removed from this fork; copy them back from ScrollyMap_Template or from
// the loss piece if a later chapter needs one.

import AreaReveal from "./AreaReveal";
import CompanionCard from "./CompanionCard";

export const STAGES = {
  // One ranked area: held mid-screen, two-beat raster reveal
  AreaReveal,

  // The hand-off to the companion story, after the last land
  CompanionCard,
};
