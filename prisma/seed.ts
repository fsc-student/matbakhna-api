import { prisma } from "../src/db.js";
import { recipes } from "../src/data/recipes.js";
import { RecipeInputSchema } from "../src/schemas/recipe.schema.js";

await prisma.recipe.deleteMany();
for (const r of recipes) await prisma.recipe.create({ data: RecipeInputSchema.parse(r) });
console.log(`seeded ${recipes.length} recipes`);
await prisma.$disconnect();
