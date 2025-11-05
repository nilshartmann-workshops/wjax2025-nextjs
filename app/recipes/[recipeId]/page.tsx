import { notFound } from "next/navigation";
import { Suspense } from "react";

import LoadingIndicator from "@/app/components/LoadingIndicator.tsx";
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

  // KEIN WASSER FALL MEHR, DAFÜR GLOBAL LOADING INDICATOR
  const exploreRecipesPromise = fetchExploreRecipes(recipeId);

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

          -> WÄHREND WIR WARTEN,
             IST DER REST DER SEITE INTERAKTIV
             (z. B. Servings)

          */}
          <Suspense fallback={<LoadingIndicator />}>
            <ExploreRecipeSlider
              exploreRecipesPromise={exploreRecipesPromise}
            />
          </Suspense>
        </SidebarBox>
      }
    />
  );
}
