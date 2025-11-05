import { notFound } from "next/navigation";

import { fetchRecipe } from "@/app/components/queries-neu.ts";
import RecipeDetails from "@/app/components/recipepage/RecipeDetails.tsx";

// -----------------------
//  rpage
// -----------------------

type RecipePageProps = {
  params: Promise<Record<string, string>>;
};

// Navigation zeigen
//  - Newsletter und Breaking News bleiben erhalten
//  - je nachdem, wie wir einsteigen sieht es anderes aus (HTML vs. RSC)
//

export default async function RecipePage({ params }: RecipePageProps) {
  const { recipeId } = await params;

  const recipe = await fetchRecipe(recipeId);
  if (!recipe) {
    return notFound();
  }

  return <RecipeDetails recipe={recipe.recipe} />;
}
