// Donut Duel entry: writes one complete donut recipe for 1 kg of
// high-protein flour to /output/entry.txt. The recipe was chosen by an
// internal head-to-head tournament over 12 candidates, judged by the
// competition rubric: completeness first, then deliciousness, clarity,
// measurement accuracy, and high-protein flour handling.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Midnight Chocolate Donuts — 1 kg High-Protein Flour
Mix: 1 kg high-protein flour, 11 g instant yeast, 120 g sugar, 18 g salt, 2 eggs (100 g), 480 ml warm milk (38°C), 80 g soft butter.
1. Whisk flour, yeast, sugar, salt. Add eggs and milk; stir into a rough dough. Rest 15 min so the strong flour hydrates.
2. Knead 10–12 min until smooth and elastic; it should stretch thin without tearing. Work in the butter until shiny.
3. Cover and rise 60–90 min at 28°C until doubled in size.
4. Roll to 1.5 cm; cut rings and holes. Proof 30–45 min until puffy and jiggly.
5. Fry in oil at 170–175°C, 60–90 sec a side, until golden. Lift onto a wire rack.
Toppings: (a) Chocolate ganache — 150 g dark chocolate, 100 ml warm cream; dip the tops. (b) Cocoa sugar — 100 g sugar, 2 tbsp cocoa; dust warm donuts.
Tips: use a thermometer — oil below 170°C makes greasy donuts, above 175°C burns them raw inside. Never over-proof: if a poked dent stays, fry now. Fry in batches so the temperature never crashes.`;

// The gate allows 1 to 1000 characters of UTF-8 text.
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`recipe is ${RECIPE.length} characters, must be 1-1000`);
}
if (RECIPE !== RECIPE.trim()) {
  throw new Error("recipe must not start or end with whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`wrote /output/entry.txt (${RECIPE.length} characters)`);
