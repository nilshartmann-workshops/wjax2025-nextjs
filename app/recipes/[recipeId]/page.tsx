import { notFound } from "next/navigation";

import {
  fetchExploreRecipes,
  fetchRecipe,
} from "@/app/components/queries-neu.ts";
import ExploreRecipeSlider from "@/app/components/recipepage/ExploreRecipeSlider.tsx";
import RecipeDetails from "@/app/components/recipepage/RecipeDetails.tsx";
import { SidebarBox } from "@/app/components/SidebarBox.tsx";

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

  // WASSERFALL KÜMMERN WIR UNS SPÄTER
  const exploreRecipes = await fetchExploreRecipes(recipeId);

  const recipe = await fetchRecipe(recipeId);
  if (!recipe) {
    return notFound();
  }

  return (
    <RecipeDetails
      recipe={recipe.recipe}
      sidebar={
        <SidebarBox title={"Explore"}>
          {/*
          CLIENT KOMPONENTE!!!
          Hier noch nichts Neues, Daten-Übergabe haben wir
          schon bei den Servings gesehen
          */}
          <ExploreRecipeSlider exploreRecipes={exploreRecipes} />
        </SidebarBox>
      }
    />
  );
}
